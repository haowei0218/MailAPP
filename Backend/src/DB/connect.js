require('dotenv').config()
const { Pool } = require('pg')
// const CLOUD_POSTGRESQL_URL = "postgresql://postgres.uouxstpuuucbbafqkagc:JS%40imxHVTn2tP%23s@aws-1-us-east-2.pooler.supabase.com:6543/postgres"
// const CLOUD_POSTGRESQL_HOST = "aws-1-us-east-2.pooler.supabase.com"
// const CLOUD_POSTGRESQL_PORT = 6543
// const CLOUD_POSTGRESQL_USER = "postgres.uouxstpuuucbbafqkagc"
// const CLOUD_POSTGRESQL_PASSWORD = "JS@imxHVTn2tP#s"
// const CLOUD_POSTGRESQL_DATABASE = "postgres"

// const LOCALHOST_PASSWORD = "123456"

const CLOUD_POSTGRESQL_POOL = new Pool({
    connectionString: process.env.CLOUD_POSTGRESQL_URL,
    log: (message) => console.log(message)
})

module.exports = CLOUD_POSTGRESQL_POOL