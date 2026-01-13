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
      'SELECT * FROM tasks ORDER BY created_at DESC'
    )
    
    await connection.end()
    
    return rows
  } catch (error) {
    console.error('Database error:', error)
    throw createError({
      statusCode: 500,
      message: 'Erreur de connexion à la base de données'
    })
  }
})