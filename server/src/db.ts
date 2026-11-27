import { Pool } from 'pg'
import { config } from './config'

const pool = new Pool({
  connectionString: config.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 20000,
  ssl: {
    rejectUnauthorized: true,
  },
})

// Monitor database connection errors
pool.on('error', (err) => {
  console.error('Database pool error:', err.message)
})

// Test the actual database pool
const testDatabaseConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW()')

    console.log(
      'BAZZY DATABASE POOL CONNECTED:',
      result.rows[0].now
    )
  } catch (error) {
    console.error(
      'BAZZY DATABASE POOL FAILED:',
      error instanceof Error ? error.message : error
    )
  }
}

testDatabaseConnection()

export default pool