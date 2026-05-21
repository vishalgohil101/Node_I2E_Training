const mongoose = require('mongoose');

const dotenv = require('dotenv');

const Course = require('../src/models/Course');
const logger = require('../src/config/logger');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedCourses = async () => {
    try {
        await Course.deleteMany();

        await Course.insertMany([
            {
                title: 'Node.js Basics',
                description: 'Learn Node.js fundamentals',
                instructor: 'John Doe',
                isPublic: true,
                maxStudents: 5,
            },
            {
                title: 'React Fundamentals',
                description: 'Learn React basics',
                instructor: 'Jane Smith',
                isPublic: true,
                maxStudents: 5,
            },
            {
                title: 'Advanced GraphQL',
                description: 'Deep dive into GraphQL',
                instructor: 'Alex Johnson',
                isPublic: false,
                maxStudents: 3,
            },
            {
                title: 'System Design',
                description: 'Learn scalable architecture',
                instructor: 'Robert Brown',
                isPublic: false,
                maxStudents: 2,
            },
        ]);

        console.log('Courses seeded successfully');

        process.exit();
    } catch (error) {
        logger.error(error.message);
        console.error("Error in seeder", error);
        process.exit(1);
    }
};

seedCourses();