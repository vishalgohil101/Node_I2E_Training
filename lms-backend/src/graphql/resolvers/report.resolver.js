const {
    getLoginReport,
    getDailyStatistics,
} = require("../../services/report.service");

module.exports = {
    Query: {
        loginReport: async (_, args, context) => {
            if (!context.user) {
                throw new Error("Unauthorized");
            }

            if (context.user.userType !== "admin") {
                throw new Error("Only admin allowed");
            }

            return getLoginReport();
        },
        dailyStatistics: async (_, args, context) => {
            if (!context.user) {
                throw new Error("Unauthorized");
            }

            if (context.user.userType !== "admin") {
                throw new Error("Only admin allowed");
            }

            return getDailyStatistics();
        },
    },
};
