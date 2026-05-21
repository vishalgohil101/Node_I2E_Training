const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const createApp = require("../src/app");

const User = require("../src/models/User");

const Course = require("../src/models/Course");

const UserCourse = require("../src/models/UserCourse");

let app;

let token;

let user;

let course;

beforeEach(async () => {
    app = await createApp();

    /*
    |--------------------------------------------------------------------------
    | CREATE TEST USER
    |--------------------------------------------------------------------------
    */

    const hashedPassword = await bcrypt.hash("123456", 10);

    user = await User.create({
        firstName: "Test",

        lastName: "Student",

        dateOfBirth: "2000-01-01",

        address: "Ahmedabad",

        contactNumber: "9999999999",

        email: "student@test.com",

        password: hashedPassword,

        userType: "student",
    });

    /*
    |--------------------------------------------------------------------------
    | JWT TOKEN
    |--------------------------------------------------------------------------
    */

    token = jwt.sign(
        {
            userId: user._id.toString(),

            userType: user.userType,
        },

        process.env.JWT_SECRET,
    );

    /*
    |--------------------------------------------------------------------------
    | TEST COURSE
    |--------------------------------------------------------------------------
    */

    course = await Course.create({
        title: "Node.js Basics",

        description: "Backend Course",

        instructor: "John Doe",

        isPublic: true,

        maxStudents: 2,

        isActive: true,
    });
});

describe("Course GraphQL APIs", () => {
    /*
        |--------------------------------------------------------------------------
        | GET COURSES
        |--------------------------------------------------------------------------
        */

    test("should fetch courses", async () => {
        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                            query {
                              courses {
                                title
                                instructor
                              }
                            }
                          `,
            });

        expect(response.status).toBe(200);

        expect(response.body.data.courses.length).toBeGreaterThan(0);
    });

    /*
        |--------------------------------------------------------------------------
        | SUBSCRIBE COURSE
        |--------------------------------------------------------------------------
        */

    test("should subscribe course successfully", async () => {
        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                            mutation {
                              subscribeCourse(
                                userId: "${user._id}"
                                courseId: "${course._id}"
                              ) {
                                success
                                message
                              }
                            }
                          `,
            });

        expect(response.status).toBe(200);

        expect(response.body.errors).toBeUndefined();
        expect(response.body.data.subscribeCourse.success).toBe(true);
    });

    /*
        |--------------------------------------------------------------------------
        | DUPLICATE SUBSCRIPTION
        |--------------------------------------------------------------------------
        */

    test("should prevent duplicate subscription", async () => {
        /*
            |--------------------------------------------------------------------------
            | FIRST SUBSCRIPTION
            |--------------------------------------------------------------------------
            */

        await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                    mutation {
                      subscribeCourse(
                        userId: "${user._id}"
                        courseId: "${course._id}"
                      ) {
                        success
                        message
                      }
                    }
                `,
            });

        /*
            |--------------------------------------------------------------------------
            | DUPLICATE SUBSCRIPTION
            |--------------------------------------------------------------------------
            */

        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                        mutation {
                          subscribeCourse(
                            userId: "${user._id}"
                            courseId: "${course._id}"
                          ) {
                            success
                            message
                          }
                        }
                    `,
            });

        expect(response.body.errors).toBeDefined();
    });

    /*
        |--------------------------------------------------------------------------
        | MY COURSES
        |--------------------------------------------------------------------------
        */

    test("should fetch my courses", async () => {
        /*
            |--------------------------------------------------------------------------
            | SUBSCRIBE COURSE
            |--------------------------------------------------------------------------
            */

        await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                    mutation {
                      subscribeCourse(
                        userId: "${user._id}"
                        courseId: "${course._id}"
                      ) {
                        success
                        message
                      }
                    }
                `,
            });

        /*
            |--------------------------------------------------------------------------
            | FETCH MY COURSES
            |--------------------------------------------------------------------------
            */

        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                        query {
                          myCourses {
                            title
                          }
                        }
                    `,
            });

        expect(response.status).toBe(200);

        expect(response.body.data.myCourses.length).toBe(1);
    });

    test("should fail myCourses without token", async () => {
        const response = await request(app)
            .post("/graphql")
            .send({
                query: `
                query {
                    myCourses {
                        title
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should fail subscribe without token", async () => {
        const response = await request(app)
            .post("/graphql")
            .send({
                query: `
                mutation {
                    subscribeCourse(
                        userId: "${user._id}"
                        courseId: "${course._id}"
                    ) {
                        success
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should fail subscription for different user", async () => {
        const anotherToken = jwt.sign(
            {
                userId: new mongoose.Types.ObjectId(),
                userType: "student",
            },

            process.env.JWT_SECRET,
        );

        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${anotherToken}`)
            .send({
                query: `
                mutation {
                    subscribeCourse(
                        userId: "${user._id}"
                        courseId: "${course._id}"
                    ) {
                        success
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should fail if course not found", async () => {
        const fakeCourseId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                        mutation {
                            subscribeCourse(
                                userId: "${user._id}"
                                courseId: "${fakeCourseId}"
                            ) {
                                success
                            }
                        }
                    `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should fail if course capacity reached", async () => {
        course.maxStudents = 1;

        await course.save();

        /*
        |--------------------------------------------------------------------------
        | FILL COURSE CAPACITY
        |--------------------------------------------------------------------------
        */

        await UserCourse.create({
            userId: new mongoose.Types.ObjectId(),

            courseId: course._id,
        });

        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                        mutation {
                            subscribeCourse(
                                userId: "${user._id}"
                                courseId: "${course._id}"
                            ) {
                                success
                            }
                        }
                    `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should handle malformed authorization header", async () => {
        const response = await request(app)
            .post("/graphql")
            .set("authorization", "Bearer")
            .send({
                query: `
                        query {
                            myCourses {
                                title
                            }
                        }
                    `,
            });

        expect(response.body.errors).toBeDefined();
    });
});
