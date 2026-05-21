module.exports = {
    apps: [
        {
            name: "lms-backend",
            script: "src/server.js",
            watch: false,
            instances: 1,
            autorestart: true,
            env: {
                NODE_ENV:
                    "development",
            },
        },
    ],
};