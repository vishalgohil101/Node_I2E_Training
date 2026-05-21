const courseTypeDefs = `#graphql

  type Course {
    id: ID!
    title: String!
    description: String!
    instructor: String!
    isPublic: Boolean!
    maxStudents: Int!
    isActive: Boolean!
    enrolledCount: Int
  }

  type SubscriptionResponse {
    success: Boolean!
    message: String!
  }

  extend type Query {
    courses: [Course]
    myCourses: [Course]
  }

  extend type Mutation {
    subscribeCourse(
      userId: ID!
      courseId: ID!
    ):SubscriptionResponse
  }
`;

module.exports = courseTypeDefs;