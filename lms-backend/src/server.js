require("dotenv").config();
const connectDB = require("./config/db");
const logger = require("./config/logger");
const createApp = require("./app");
require("./cron/statistics.cron");
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();
        const app = await createApp();

        app.listen(PORT, () => {
            logger.info(`Server running on port ${PORT} => Apollo server: http://localhost:${PORT}/graphql`);
        });

    } catch (error) {
        logger.error(error.message);
        process.exit(1);
    }
};

startServer();
