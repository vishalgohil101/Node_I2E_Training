const baseSchema = require("./base.schema");
const authSchema = require("./auth.schema");
const courseSchema = require("./course.schema");
const reportSchema = require("./report.schema");

const typeDefs = [baseSchema, authSchema, courseSchema, reportSchema];

module.exports = typeDefs;
