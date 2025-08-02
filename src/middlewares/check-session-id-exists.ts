import { FastifyReply, FastifyRequest } from 'fastify'
import { knex } from '../../db/database'

export async function checkSessionId(req: FastifyRequest, res: FastifyReply) {
  const { sessionId } = req.cookies

  if (!sessionId) {
    return res
      .status(401)
      .send({ error: 'Unauthorized: Session Id not informed.' })
  }
  const user = await knex('users').where('session_id', sessionId).first()

  if (!user) {
    return res.status(401).send({ error: 'Unauthorized: User Not Found.' })
  }

  req.user = user
}
