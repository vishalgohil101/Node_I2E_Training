const mongoose = require("mongoose");

const loginStatisticSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        userType: {
            type: String,
            enum: ["student", "admin"],
            required: true,
        },

        loginTime: {
            type: Date,
            default: Date.now,
        },

        ipAddress: {
            type: String,
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("LoginStatistic", loginStatisticSchema);
