async function Query(db, sql, values = []) {
    try {
        const res = await db.query(sql, values)
        console.log(res.rows)
        return res.rows
    } catch (error) {
        console.error(error)
    }
}



const Resolvers = {
    Query: {
        GetMessages: async (parent, args, { db }) => {
            const res = await Query(db, 'SELECT * FROM "MailContain"')
            return res
        }
    },
    Mutation: {
        UpdateMessageStatus: async (parent, { id, isreply }, { db }) => {
            const res = await Query(db, 'UPDATE "MailContain" SET isreply = $2 WHERE id = $1 RETURNING *', [id, isreply])
            return res
        }
    }
}

module.exports = Resolvers