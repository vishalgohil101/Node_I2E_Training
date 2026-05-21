const {
    getCourses,
    subscribeCourse,
    getMyCourses,
} = require("../../services/course.service");
const UserCourse = require("../../models/UserCourse");

const courseResolvers = {
    Query: {
        courses: async (_, args, context) => {
            return getCourses(context.user);
        },
        myCourses: async (_, args, context) => {
            if (!context.user) {
                throw new Error("Unauthorized");
            }

            return getMyCourses(context.user.userId);
        },
    },
    Course: {
        enrolledCount: async (parent) => {
            return UserCourse.countDocuments({
                courseId: parent._id,
            });
        },
    },
    Mutation: {
        subscribeCourse: async (_, { courseId, userId }, context) => {
            if (!context.user) {
                throw new Error("Unauthorized");
            }

            if (String(context.user.userId) !== String(userId)) {
                throw new Error("Unauthorized subscription");
            }

            await subscribeCourse(userId, courseId);

            return {
                success: true,
                message: "Course subscribed successfully",
            };
        },
    },
};

module.exports = courseResolvers;
