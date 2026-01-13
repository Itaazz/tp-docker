import mysql from 'mysql2/promise'

export default defineEventHandler(async (event) => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'db',
      user: process.env.DB_USER || 'todouser',
      password: process.env.DB_PASSWORD || 'todopass',
      database: process.env.DB_NAME || 'tododb'
    })

    const [rows] = await connection.execute(
      'SELECT COUNT(*) as total, SUM(completed) as completed FROM tasks'
    ) as any
    
    await connection.end()
    
    const stats = rows[0]
    return {
      total: stats.total || 0,
      completed: stats.completed || 0,
      pending: (stats.total || 0) - (stats.completed || 0)
    }
  } catch (error) {
    console.error('Database error:', error)
    return { total: 0, completed: 0, pending: 0 }
  }
})