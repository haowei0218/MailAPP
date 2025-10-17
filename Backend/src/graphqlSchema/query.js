const { gql } = require("apollo-server-express");
const { Message } = require("./typeDefs");

const UserQueryDefs = gql`
  ${Message}
  type Query {
    GetMessages: [Message]
  }
`;

module.exports = UserQueryDefs