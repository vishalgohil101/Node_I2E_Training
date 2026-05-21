require("dotenv").config();
const mongoose = require("mongoose");

const {
    MongoMemoryServer,
} = require(
    "mongodb-memory-server",
);

let mongoServer;

beforeAll(async () => {
    /*
    |--------------------------------------------------------------------------
    | IN-MEMORY MONGO SERVER
    |--------------------------------------------------------------------------
    */

    mongoServer =
        await MongoMemoryServer.create();

    const mongoUri =
        mongoServer.getUri();

    /*
    |--------------------------------------------------------------------------
    | CONNECT TEST DB
    |--------------------------------------------------------------------------
    */

    await mongoose.connect(
        mongoUri,
    );
});

afterEach(async () => {
    /*
    |--------------------------------------------------------------------------
    | CLEAN DATABASE
    |--------------------------------------------------------------------------
    */

    const collections =
        mongoose.connection.collections;

    for (const key in collections) {
        const collection =
            collections[key];

        await collection.deleteMany();
    }
});

afterAll(async () => {
    /*
    |--------------------------------------------------------------------------
    | CLOSE DB
    |--------------------------------------------------------------------------
    */

    await mongoose.connection.dropDatabase();

    await mongoose.connection.close();

    await mongoServer.stop();
});