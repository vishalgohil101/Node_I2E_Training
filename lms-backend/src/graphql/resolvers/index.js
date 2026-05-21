const authResolvers = require("./auth.resolver");
const courseResolvers = require("./course.resolver");
const reportResolvers = require("./report.resolver");

const resolvers = {
    Query: {
        health: () => "GraphQL Server Running",
        ...courseResolvers.Query,
        ...reportResolvers.Query,
    },

    Mutation: {
        ...authResolvers.Mutation,
        ...courseResolvers.Mutation,
    },

    Course: courseResolvers.Course,
};

module.exports = resolvers;
