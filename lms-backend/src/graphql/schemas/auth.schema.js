const authTypeDefs = `#graphql

  type User {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    userType: String!
  }

  extend type Mutation {
    registerStudent(
      firstName: String!
      lastName: String!
      dateOfBirth: String!
      address: String!
      contactNumber: String!
      email: String!
      password: String!
    ): User
  }

`;

module.exports = authTypeDefs;