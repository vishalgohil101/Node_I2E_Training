require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");
const Course = require("../src/models/Course");
const connectDB = require("../src/config/db");
const logger = require("../src/config/logger");

const seedData = async () => {
    try {
        await connectDB();

        /*
            |--------------------------------------------------------------------------
            | CLEAR OLD DATA
            |--------------------------------------------------------------------------
            */

        // await User.deleteMany();

        // await Course.deleteMany();

        logger.info("Old data removed");

        /*
            |--------------------------------------------------------------------------
            | PASSWORD
            |--------------------------------------------------------------------------
            */

        const hashedPassword = await bcrypt.hash("123", 10);

        /*
            |--------------------------------------------------------------------------
            | ADMIN
            |--------------------------------------------------------------------------
            */

        const admin = await User.create({
            firstName: "Admin1",
            lastName: "User1",
            dateOfBirth: "1995-01-01",
            address: "Ahmedabad",
            contactNumber: "9999999999",
            email: "admin1@lms.com",
            password: hashedPassword,
            userType: "admin",
        });

        /*
            |--------------------------------------------------------------------------
            | STUDENTS
            |--------------------------------------------------------------------------
            */

        // const studentPassword = await bcrypt.hash("123", 10);

        // await User.insertMany([
        //     {
        //         firstName: "student1",
        //         lastName: "user1",
        //         dateOfBirth: "2000-01-01",
        //         address: "Delhi",
        //         contactNumber: "8888888881",
        //         email: "student1@test.com",
        //         password: studentPassword,
        //         userType: "student",
        //     },

        //     {
        //         firstName: "student2",
        //         lastName: "user2",
        //         dateOfBirth: "2001-05-10",
        //         address: "Ahmedabad",
        //         contactNumber: "8888888882",
        //         email: "student2@test.com",
        //         password: studentPassword,
        //         userType: "student",
        //     },
        // ]);

        /*
            |--------------------------------------------------------------------------
            | COURSES
            |--------------------------------------------------------------------------
            */

        // await Course.insertMany([
        //     {
        //         title: "Node.js Basics",
        //         description: "Learn backend development with Node.js",
        //         instructor: "John Doe",
        //         isPublic: true,
        //         maxStudents: 5,
        //         isActive: true,
        //     },

        //     {
        //         title: "Advanced React",
        //         description: "Learn advanced React concepts",
        //         instructor: "Jane Smith",
        //         isPublic: false,
        //         maxStudents: 3,
        //         isActive: true,
        //     },

        //     {
        //         title: "MongoDB Mastery",
        //         description: "Master MongoDB database",
        //         instructor: "David Lee",
        //         isPublic: true,
        //         maxStudents: 10,
        //         isActive: true,
        //     },
        // ]);

        logger.info("Seed data inserted successfully");

        process.exit(0);
    } catch (error) {
        console.error(error);

        process.exit(1);
    }
};

seedData();
