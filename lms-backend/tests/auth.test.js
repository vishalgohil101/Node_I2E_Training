const request = require("supertest");
const bcrypt = require("bcryptjs");
const createApp = require("../src/app");
const User = require("../src/models/User");

let app;

beforeAll(async () => {
    app = await createApp();
});

describe("Auth API", () => {
    /*
        |--------------------------------------------------------------------------
        | INVALID LOGIN
        |--------------------------------------------------------------------------
        */

    test("should fail login with invalid credentials", async () => {
        const response = await request(app).post("/api/auth/login").send({
            email: "wrong@test.com",
            password: "wrong",
            userType: "student",
        });

        expect(response.status).toBe(401);
    });

    /*
        |--------------------------------------------------------------------------
        | SUCCESSFUL LOGIN
        |--------------------------------------------------------------------------
        */

    test("should login successfully", async () => {
        const hashedPassword = await bcrypt.hash("123456", 10);

        await User.create({
            firstName: "Test",
            lastName: "User",
            dateOfBirth: "2000-01-01",
            address: "Ahmedabad",
            contactNumber: "9999999999",
            email: "test@test.com",
            password: hashedPassword,
            userType: "student",
        });

        const response = await request(app).post("/api/auth/login").send({
            email: "test@test.com",
            password: "123456",
            userType: "student",
        });

        expect(response.status).toBe(200);

        expect(response.body.data.token).toBeDefined();
    });

    /*
        |--------------------------------------------------------------------------
        | INVALID USER TYPE
        |--------------------------------------------------------------------------
        */

    test("should fail for invalid user type", async () => {
        const hashedPassword = await bcrypt.hash("123456", 10);

        await User.create({
            firstName: "Admin",
            lastName: "User",
            dateOfBirth: "2000-01-01",
            address: "Ahmedabad",
            contactNumber: "9999999999",
            email: "admin@test.com",
            password: hashedPassword,
            userType: "admin",
        });

        const response = await request(app).post("/api/auth/login").send({
            email: "admin@test.com",

            password: "123456",

            userType: "student",
        });

        expect(response.status).toBe(401);
    });

    test("should fail login without password", async () => {
        const response = await request(app).post("/api/auth/login").send({
            email: "test@test.com",
        });

        expect(response.status).toBe(400);
    });

    test("should fail login with wrong password", async () => {
        const response = await request(app).post("/api/auth/login").send({
            email: "test@test.com",

            password: "wrongpassword",

            userType: "student",
        });

        expect(response.status).toBe(401);
    });

    test("should fail login without email", async () => {
        const response = await request(app).post("/api/auth/login").send({
            password: "123456",
        });

        expect(response.status).toBe(400);
    });

    test("should register student", async () => {
        const response = await request(app)
            .post("/graphql")
            .send({
                query: `
                        mutation {
                            registerStudent(
                                firstName: "John"
                                lastName: "Doe"
                                dateOfBirth: "2000-01-01"
                                address: "Test"
                                contactNumber: "9999999999"
                                email: "john@test.com"
                                password: "123456"
                            ) {
                                email
                            }
                        }
                    `,
            });

        expect(response.status).toBe(200);
    });

    test("should fail login without userType", async () => {
        const response = await request(app).post("/api/auth/login").send({
            email: "test@test.com",

            password: "123456",
        });

        expect(response.status).toBe(400);
    });

    test(
    "should fail if user does not exist",
    async () => {
        const response =
            await request(app)
                .post(
                    "/api/auth/login",
                )
                .send({
                    email:
                        "nouser@test.com",

                    password:
                        "123456",

                    userType:
                        "student",
                });

        expect(
            response.status,
        ).toBe(401);
    },
);
});
