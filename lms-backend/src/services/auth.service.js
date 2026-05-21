const User = require("../models/User");
const LoginStatistic = require("../models/LoginStatistic");
const { hashPassword, comparePassword } = require("../utils/bcrypt");
const logger = require("../config/logger");

const { generateToken } = require("../utils/jwt");

const registerUser = async (payload) => {
    const existingUser = await User.findOne({
        email: payload.email,
    });

    if (existingUser) {

        logger.error(
            `Registration failed: User with email ${payload.email} already exists`,
        );
        throw new Error("User already exists");
    }

    const hashedPassword = await hashPassword(payload.password);

    const user = await User.create({
        ...payload,
        userType: 'student',
        password: hashedPassword,
    });
    logger.info(`User registered successfully: ${user.email}`);
    return user;
};

const loginUser = async (email, password, userType, ipAddress) => {
    const user = await User.findOne({
        email,
    });

    if (!user) {
        logger.error(`Login failed: No user found with email ${email}`);
        throw new Error("Invalid credentials");
    }

    if (user.userType !== userType) {
        logger.error(`Login failed: User type mismatch for email ${email}. Expected ${user.userType}, got ${userType}`);
        throw new Error("Invalid user type");
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
        logger.error(`Login failed: Incorrect password for email ${email}`);
        throw new Error("Invalid credentials");
    }

    await LoginStatistic.create({
        userId: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userType: user.userType,
        ipAddress: ipAddress || "Unknown",
    });

    const token = generateToken({
        userId: user._id,
        userType: user.userType,
        email: user.email
    });
    logger.info(`User logged in successfully: ${user.email} from IP ${ipAddress}`);
    return {
        token,
        user,
    };
};

module.exports = {
    registerUser,
    loginUser,
};
