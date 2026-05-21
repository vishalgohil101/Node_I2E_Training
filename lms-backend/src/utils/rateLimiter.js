const rateLimit = require("express-rate-limit");

const createRateLimiter = () =>
    rateLimit({
        windowMs: 1 * 60 * 1000,

        max: 100,

        message: "Too many requests, please try again later.",
    });

module.exports = createRateLimiter;
