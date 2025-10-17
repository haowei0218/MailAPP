const express = require('express')
const { ApolloServer } = require('apollo-server-express')
const TypeDefs = require('./src/graphqlSchema/mergeDefs')
const Resolvers = require('./src/resolvers/resolver')
const CLOUD_POSTGRESQL_POOL = require('./src/DB/connect')

function connectDB() {
    CLOUD_POSTGRESQL_POOL.connect().then(() => {
        console.log('Connection to postgreSQL successfully')
    }).catch((error) => {
        console.error('Connection to postgreSQL fail ', error)
    })
}

connectDB()

async function startServer() {
    const app = express()
    const server = new ApolloServer({
        typeDefs: TypeDefs,
        resolvers: Resolvers,
        context: () => ({
            db: CLOUD_POSTGRESQL_POOL
        }),
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        formatError: (error) => {
            return {
                message: error.message,
                code: error.extensions.code || "INTERNAL_SERVER_ERROR",
                path: error.path
            };
        }
    })
    await server.start()
    server.applyMiddleware({ app })
    app.listen({ port: 4200 }, () => {
        console.log('runing http://localhost:4200/graphql')
    })
    app.use(express.json())
}
startServer()