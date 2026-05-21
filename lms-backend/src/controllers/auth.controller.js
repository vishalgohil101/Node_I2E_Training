const logger = require("../config/logger");
const { loginUser } = require("../services/auth.service");

const { loginSchema } = require("../validations/auth.validation");

const login = async (req, res) => {
    try {
        const { error } = loginSchema.validate(req.body);

        if (error) {
            logger.error(`Login validation failed: ${error.details[0].message}`);
            return res.status(400).json({ message: error.details[0].message });
        }

        const { email, password, userType } = req.body;

        const result = await loginUser(email, password, userType, req.ip);

        return res.status(200).json({ success: true, data: result });
    } catch (error) {
        logger.error(error.message);
        return res.status(401).json({ success: false, message: error.message });
    }
};

module.exports = { login };
