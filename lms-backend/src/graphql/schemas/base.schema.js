const baseTypeDefs = `#graphql

  type Query {
    health: String
  }

  type Mutation {
    _: String
  }

`;

module.exports = baseTypeDefs;