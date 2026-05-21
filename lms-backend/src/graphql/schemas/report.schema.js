const reportTypeDefs = `#graphql

  type UserLoginReport {
    userId: ID
    firstName: String
    lastName: String
    email: String
    userType: String
    totalLogins: Int
    lastLogin: String
    ipAddress: String
  }

  type DailyStatistic {
    date: String
    totalLogins: Int
    studentLogins: Int
    adminLogins: Int
  }

  extend type Query {
    loginReport: [UserLoginReport]
    dailyStatistics: [DailyStatistic]
  }

`;

module.exports = reportTypeDefs;