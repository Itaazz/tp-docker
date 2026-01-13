import mysql from 'mysql2/promise'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'db',
      user: process.env.DB_USER || 'todouser',
      password: process.env.DB_PASSWORD || 'todopass',
      database: process.env.DB_NAME || 'tododb'
    })

    await connection.execute('DELETE FROM tasks WHERE id = ?', [id])
    
    await connection.end()
    
    return { success: true }
  } catch (error) {
    console.error('Database error:', error)
    throw createError({
      statusCode: 500,
      message: 'Erreur lors de la suppression de la tâche'
    })
  }
})