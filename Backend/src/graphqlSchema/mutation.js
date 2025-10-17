const { gql } = require("apollo-server-express");
const { Message } = require("./typeDefs");

const MutationTypeDefs = gql`
  ${Message}
  type Mutation {
    UpdateMessageStatus(id: String!, isreply: String): [Message]
  }
`;

module.exports = MutationTypeDefs;
