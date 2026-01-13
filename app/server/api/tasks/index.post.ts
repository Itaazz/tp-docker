import mysql from 'mysql2/promise'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  if (!body.title) {
    throw createError({
      statusCode: 400,
      message: 'Le titre est requis'
    })
  }

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'db',
      user: process.env.DB_USER || 'todouser',
      password: process.env.DB_PASSWORD || 'todopass',
      database: process.env.DB_NAME || 'tododb'
    })

    const [result] = await connection.execute(
      'INSERT INTO tasks (title) VALUES (?)',
      [body.title]
    ) as any
    
    await connection.end()
    
    return { success: true, id: result.insertId }
  } catch (error) {
    console.error('Database error:', error)
    throw createError({
      statusCode: 500,
      message: 'Erreur lors de la création de la tâche'
    })
  }
})