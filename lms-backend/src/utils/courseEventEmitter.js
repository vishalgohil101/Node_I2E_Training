const logger = require("../config/logger");

const clients = [];

const addClient = (client) => {
    clients.push(client);
    logger.info("SSE CLIENT ADDED:", clients.length);
};

const removeClient = (clientId) => {
    const index = clients.findIndex((client) => client.id === clientId);

    if (index !== -1) {
        clients.splice(index, 1);
    }
    logger.info("SSE CLIENT REMOVED:", clients.length);
};

const sendCourseUpdate = (data) => {
    clients.forEach((client) => {
        client.res.write(`data: ${JSON.stringify(data)}\n\n`);
        /*
        IMPORTANT:
        flush stream immediately
        */

        if (client.res.flush) {
            client.res.flush();
        }
    });
};

module.exports = {
    addClient,
    removeClient,
    sendCourseUpdate,
};
