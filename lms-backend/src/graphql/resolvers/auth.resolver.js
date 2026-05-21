const { registerUser } = require("../../services/auth.service");

module.exports = {
    Mutation: {
        registerStudent: async (_, args) => {
            return registerUser(args);
        },
    },
};
