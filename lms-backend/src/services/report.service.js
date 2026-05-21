const DailyStatistics = require("../models/DailyStatistics");
const LoginStatistic = require("../models/LoginStatistic");

const getLoginReport = async () => {
    return LoginStatistic.aggregate([
        {
            $group: {
                _id: "$userId",

                userType: {
                    $first: "$userType",
                },

                ipAddress: {
                    $first: "$ipAddress",
                },

                totalLogins: {
                    $sum: 1,
                },

                lastLogin: {
                    $max: "$createdAt",
                },
            },
        },

        {
            $lookup: {
                from: "users",

                localField: "_id",

                foreignField: "_id",

                as: "user",
            },
        },

        {
            $unwind: {
                path: "$user",
                preserveNullAndEmptyArrays: true,
            },
        },

        {
            $sort: {
                userType: 1,

                totalLogins: -1,
            },
        },

        {
            $project: {
                _id: 0,

                userId: "$_id",

                firstName: "$user.firstName",

                lastName: "$user.lastName",

                email: "$user.email",

                userType: 1,

                ipAddress: 1,

                totalLogins: 1,

                lastLogin: {
                    $dateToString: {
                        format: "%Y-%m-%d %H:%M:%S",

                        date: "$lastLogin",
                    },
                },
            },
        },
    ]);
};

const getDailyStatistics = async () => {
    return DailyStatistics.find().sort({
        date: -1,
    });
};

module.exports = {
    getLoginReport,
    getDailyStatistics,
};
