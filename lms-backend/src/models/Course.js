const mongoose = require('mongoose');

const courseSchema =
    new mongoose.Schema(
        {
            title: {
                type: String,
                required: true,
                trim: true,
            },

            description: {
                type: String,
                required: true,
            },

            instructor: {
                type: String,
                required: true,
                trim: true,
            },

            isPublic: {
                type: Boolean,
                default: true,
            },

            maxStudents: {
                type: Number,
                required: true,
                min: 1,
            },

            isActive: {
                type: Boolean,
                default: true,
            },
        },

        {
            timestamps: true,
        }
    );

module.exports = mongoose.model('Course', courseSchema);