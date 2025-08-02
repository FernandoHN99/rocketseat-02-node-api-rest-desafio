import { knex as setupKnex, Knex } from 'knex'
import { _env } from '../src/env'

export const config: Knex.Config = {
  client: _env.DATABASE_CLIENT,
  connection:
    _env.DATABASE_CLIENT === 'sqlite'
      ? {
          filename: _env.DATABASE_URL,
        }
      : _env.DATABASE_URL,
  useNullAsDefault: true,
  migrations: {
    extension: 'ts',
    directory: './db/migrations',
  },
}

export const knex = setupKnex(config)
