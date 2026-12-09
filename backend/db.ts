import mysql from 'mysql2/promise'

declare const process: {
  env: Record<string, string | undefined>
}

export const db = mysql.createPool({
  uri: process.env.DATABASE_URL,
  ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  connectionLimit: 5,
  dateStrings: true,
})
