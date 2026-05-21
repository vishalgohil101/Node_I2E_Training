const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const archiver = require("archiver");
const LoginStatistic = require("../models/LoginStatistic");
const DailyStatistics = require("../models/DailyStatistics");
const logger = require("../config/logger");

/*
|--------------------------------------------------------------------------
| DAILY CRON JOB
|--------------------------------------------------------------------------
|
| Runs every day at midnight
|
| 1. Zip logs folder
| 2. Store daily login statistics
|
*/

cron.schedule("0 0 * * *", async () => {
    try {
        logger.info("Running daily statistics cron...");

        /*
        |--------------------------------------------------------------------------
        | CREATE BACKUP DIRECTORY IF NOT EXISTS
        |--------------------------------------------------------------------------
        */

        const backupDir = path.join(__dirname, "../backup");

        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, {
                recursive: true,
            });
        }

        /*
        |--------------------------------------------------------------------------
        | ZIP LOG FILES
        |--------------------------------------------------------------------------
        */

        const currentDate = new Date().toISOString().split("T")[0];
        const zipFilePath = path.join(backupDir, `logs-${currentDate}.zip`);
        const output = fs.createWriteStream(zipFilePath);

        const archive = archiver("zip", {
            zlib: {
                level: 9,
            },
        });

        archive.pipe(output);

        /*
        |--------------------------------------------------------------------------
        | LOGS DIRECTORY
        |--------------------------------------------------------------------------
        */

        const logsPath = path.join(
            __dirname,
            "../logs",
        );

        if (fs.existsSync(logsPath)) {
            archive.directory(logsPath, false);
            await archive.finalize();

            logger.info(`Logs archived successfully: ${zipFilePath}`);
        } else {
            logger.warn("Logs folder does not exist");
        }

        /*
        |--------------------------------------------------------------------------
        | TODAY DATE RANGE
        |--------------------------------------------------------------------------
        */

        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        /*
        |--------------------------------------------------------------------------
        | CONSOLIDATE TODAY LOGIN STATISTICS
        |--------------------------------------------------------------------------
        */

        const totalLogins = await LoginStatistic.countDocuments({
            createdAt: {
                $gte: startOfDay,
                $lte: endOfDay,
            },
        });

        const studentLogins = await LoginStatistic.countDocuments({
            userType: "student",

            createdAt: {
                $gte: startOfDay,
                $lte: endOfDay,
            },
        });

        const adminLogins = await LoginStatistic.countDocuments({
            userType: "admin",

            createdAt: {
                $gte: startOfDay,
                $lte: endOfDay,
            },
        });

        /*
        |--------------------------------------------------------------------------
        | SAVE DAILY STATISTICS
        |--------------------------------------------------------------------------
        */

        await DailyStatistics.findOneAndUpdate(
            {
                date: currentDate,
            },
            {
                date: currentDate,
                totalLogins,
                studentLogins,
                adminLogins,
            },
            {
                upsert: true,
                new: true,
            },
        );

        logger.info("Daily statistics saved successfully");
    } catch (error) {
        logger.error(`Daily cron failed: ${error.message}`);
        console.error(error);
    }
});
