const {
    addClient,
    removeClient,
    sendCourseUpdate,
} = require("../src/utils/courseEventEmitter");

describe("Course Event Emitter", () => {
    test("should add client", () => {
        const mockClient = {
            id: 1,

            res: {
                write: jest.fn(),
            },
        };

        addClient(mockClient);
    });

    test("should send course update", () => {
        const mockWrite = jest.fn();

        const mockClient = {
            id: 2,

            res: {
                write: mockWrite,
            },
        };

        addClient(mockClient);

        sendCourseUpdate({
            courseId: "123",

            enrolledCount: 5,
        });

        expect(mockWrite).toHaveBeenCalled();
    });

    test("should remove client", () => {
        removeClient(2);
    });

    test("should handle removing unknown client", () => {
        removeClient(9999);
    });
});
