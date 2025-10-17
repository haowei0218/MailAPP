const { mergeTypeDefs } = require('@graphql-tools/merge')
const MutationTypeDefs = require('./mutation')
const UserQueryDefs = require('./query')
const { Message } = require('./typeDefs')

const MergeTypeDefs = mergeTypeDefs([MutationTypeDefs, UserQueryDefs, Message])
module.exports = MergeTypeDefs