const request = require("supertest");

const createApp = require("../src/app");

let app;

beforeAll(async () => {
    app = await createApp();
});

describe.skip("SSE Routes", () => {
    test("should connect to SSE endpoint", async () => {
        const response = await request(app).get("/api/sse/course-updates");
        expect(response.status).toBe(200);
        expect(response.headers["content-type"]).toContain("text/event-stream");
    });
});
