const { gql } = require('apollo-server-express')

const Message = gql`
    type Message {
        id:String
        title:String
        message:String
        category:String
        createtime:String
        isreply:String
    }
`

module.exports = { Message }