import { FastifyInstance } from 'fastify'
import z from 'zod'
import { randomUUID } from 'node:crypto'
import { knex } from '../../db/database'

export async function usersRoutes(app: FastifyInstance) {
  app.post('/', async (req, res) => {
    const createUserBodySchema = z.object({
      name: z.string(),
      email: z.string().email(),
    })

    const resultParse = createUserBodySchema.safeParse(req.body)
    if (!resultParse.success) {
      return res.status(400).send(JSON.stringify(resultParse.error))
    }

    const { name, email } = resultParse.data

    const userCheck = await knex('users').where('email', email).first()

    if (userCheck) {
      return res.status(409).send({ error: 'Email already used.' })
    }

    let { sessionId } = req.cookies
    if (!sessionId) {
      sessionId = randomUUID()
      res.setCookie('sessionId', sessionId, {
        path: '/',
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      })
    }

    const user = await knex('users')
      .insert({
        id: randomUUID(),
        name,
        email,
        session_id: sessionId,
      })
      .returning('*')

    res.status(201).send({ user })
  })
}
