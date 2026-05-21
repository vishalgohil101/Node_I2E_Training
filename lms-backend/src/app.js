const express = require("express");
const cors = require("cors");
const compression = require("compression");
const bodyParser = require("body-parser");
const swaggerUi = require("swagger-ui-express");
const rateLimiter = require("./utils/rateLimiter");
const authRoutes = require("./routes/auth.routes");
const sseRoutes = require("./routes/sse.routes");
const swaggerSpec = require("../docs/swagger.json");
const { createApolloServer } = require("./graphql/apollo");

const createApp = async () => {
    const app = express();

    app.use(cors());
    app.use(bodyParser.json());
    app.use(compression());
    app.use(rateLimiter());

    app.use("/api/auth", authRoutes);
    app.use("/api/sse", sseRoutes);

    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    const apolloServer = await createApolloServer();

    app.use("/graphql", express.json(), apolloServer);

    return app;
};

module.exports = createApp;
