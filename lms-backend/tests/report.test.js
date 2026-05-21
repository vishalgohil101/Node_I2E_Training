const request = require("supertest");

const mongoose = require("mongoose");

const jwt = require("jsonwebtoken");

const createApp = require("../src/app");
const User = require("../src/models/User");
const LoginStatistic = require("../src/models/LoginStatistic");

let app;

let token;

let userId;

beforeEach(async () => {
    app = await createApp();

    /*
    |--------------------------------------------------------------------------
    | SHARED USER ID
    |--------------------------------------------------------------------------
    */

    userId = new mongoose.Types.ObjectId();

    /*
    |--------------------------------------------------------------------------
    | ADMIN JWT TOKEN
    |--------------------------------------------------------------------------
    */

    token = jwt.sign(
        {
            userId: userId.toString(),

            userType: "admin",
        },

        process.env.JWT_SECRET,
    );

    /*
    |--------------------------------------------------------------------------
    | CREATE TEST USER
    |--------------------------------------------------------------------------
    */

    await User.create({
        _id: userId,

        firstName: "Admin",

        lastName: "User",

        dateOfBirth: new Date(),

        address: "Test Address",

        contactNumber: "9999999999",

        email: "admin@test.com",

        password: "123456",

        userType: "admin",
    });

    /*
    |--------------------------------------------------------------------------
    | TEST LOGIN STATISTICS
    |--------------------------------------------------------------------------
    */

    await LoginStatistic.create({
        userId,

        userType: "admin",

        ipAddress: "127.0.0.1",
    });
});

describe("Report GraphQL APIs", () => {
    /*
        |--------------------------------------------------------------------------
        | LOGIN REPORT
        |--------------------------------------------------------------------------
        */

    test("should fetch login report", async () => {
        const response = await request(app)
            .post("/graphql")
            .set("authorization", `Bearer ${token}`)
            .send({
                query: `
                    query {
                        loginReport {
                        firstName
                        email
                        totalLogins
                        }
                    }
                `,
            });

        expect(response.status).toBe(200);

        expect(response.body.data.loginReport.length).toBeGreaterThan(0);
    });

    test("should fail loginReport without token", async () => {
        const response = await request(app)
            .post("/graphql")
            .send({
                query: `
                query {
                    loginReport {
                        email
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });
    test("should fail loginReport for student", async () => {
        const studentToken = jwt.sign(
            {
                userId: userId.toString(),
                userType: "student",
            },
            process.env.JWT_SECRET,
        );

        const response = await request(app)
            .post("/graphql")
            .set(
                "authorization",
                `Bearer ${studentToken}`,
            )
            .send({
                query: `
                query {
                    loginReport {
                        email
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should fetch daily statistics", async () => {
        const response = await request(app)
            .post("/graphql")
            .set(
                "authorization",
                `Bearer ${token}`,
            )
            .send({
                query: `
                query {
                    dailyStatistics {
                        date
                        totalLogins
                    }
                }
            `,
            });

        expect(response.status).toBe(200);
    });

    test("should fail daily statistics without token", async () => {
        const response = await request(app)
            .post("/graphql")
            .send({
                query: `
                query {
                    dailyStatistics {
                        date
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });

    test("should fail daily statistics for student", async () => {
        const studentToken = jwt.sign(
            {
                userId: userId.toString(),
                userType: "student",
            },
            process.env.JWT_SECRET,
        );

        const response = await request(app)
            .post("/graphql")
            .set(
                "authorization",
                `Bearer ${studentToken}`,
            )
            .send({
                query: `
                query {
                    dailyStatistics {
                        date
                    }
                }
            `,
            });

        expect(response.body.errors).toBeDefined();
    });
});
