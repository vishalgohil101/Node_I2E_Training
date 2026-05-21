/* istanbul ignore file */

const express = require("express");

const router = express.Router();

const { addClient, removeClient } = require("../utils/courseEventEmitter");
const logger = require("../config/logger");

router.get("/course-updates", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");

    res.setHeader("Cache-Control", "no-cache");

    res.setHeader("Connection", "keep-alive");

    res.setHeader("Access-Control-Allow-Origin", "*");

    res.flushHeaders();

    const clientId = Date.now();

    const newClient = {
        id: clientId,
        res,
    };

    addClient(newClient);

    logger.info(`SSE Client Connected: ${clientId}`);

    /*
          VERY IMPORTANT
          Initial event/ping
        */

    res.write(
        `data: ${JSON.stringify({
            connected: true,
        })}\n\n`,
    );

    req.on("close", () => {
        removeClient(clientId);

        logger.info(`SSE Client Disconnected: ${clientId}`);

        res.end();
    });
});

module.exports = router;
