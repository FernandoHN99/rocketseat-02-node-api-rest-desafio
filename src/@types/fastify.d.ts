// eslint-disable-next-line
import { FastifyRequest } from 'fastify'
import { Tables } from 'knex/types/tables'

declare module 'fastify' {
  interface FastifyRequest {
    user?: Tables['users']
  }
}
