const mongoose = require("mongoose");

const dailyStatisticsSchema = new mongoose.Schema(
    {
        date: {
            type: String,
            required: true,
            unique: true,
        },

        totalLogins: {
            type: Number,
            default: 0,
        },

        studentLogins: {
            type: Number,
            default: 0,
        },

        adminLogins: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("DailyStatistics", dailyStatisticsSchema);