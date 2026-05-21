const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const logger = require("../config/logger");
const { verifyToken } = require("../utils/jwt");
const typeDefs = require("./schemas");
const resolvers = require("./resolvers");

const createApolloServer = async () => {
    const apolloServer = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await apolloServer.start();

    return expressMiddleware(apolloServer, {
        context: async ({ req }) => {
            try {
                const authHeader = req.headers.authorization || req.headers.Authorization;

                if (!authHeader) {
                    return { user: null };
                }

                const token = authHeader.split(" ")[1];
                const decoded = verifyToken(token);

                return {
                    user: decoded,
                };
            } catch (error) {
                logger.error(error.message);
                return {
                    user: null,
                };
            }
        },
    });
};

module.exports = {
    createApolloServer,
};
