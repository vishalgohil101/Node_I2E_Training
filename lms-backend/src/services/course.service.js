const Course = require("../models/Course");
const UserCourse = require("../models/UserCourse");
const logger = require("../config/logger");
const { sendCourseUpdate } = require("../utils/courseEventEmitter");

const getCourses = async (user) => {
    /*
      If logged in:
      return public + private
  
      Else:
      only public
    */

    if (user) {
        return Course.find({ isActive: true });
    }

    return Course.find({ isActive: true, isPublic: true });
};

const subscribeCourse = async (userId, courseId) => {
    const existingSubscription = await UserCourse.findOne({ userId, courseId });

    if (existingSubscription) {
        throw new Error("Already subscribed");
    }

    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    const totalSubscriptions = await UserCourse.countDocuments({ courseId });

    if (totalSubscriptions >= course.maxStudents) {
        throw new Error("Course capacity reached");
    }

    const subscription = await UserCourse.create({ userId, courseId });
    const updatedCount = await UserCourse.countDocuments({ courseId });

    sendCourseUpdate({
        courseId: courseId.toString(),
        enrolledCount: updatedCount,
    });

    logger.info(`Course subscribed: User ${userId} -> Course ${courseId}`);

    return subscription;
};

const getMyCourses = async (userId) => {
    const subscriptions = await UserCourse.find({
        userId,
    });

    const courseIds = subscriptions.map(
        (subscription) => subscription.courseId,
    );

    return Course.find({
        _id: {
            $in: courseIds,
        },
    });
};

module.exports = { getCourses, subscribeCourse, getMyCourses };
