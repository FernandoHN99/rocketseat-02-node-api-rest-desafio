// eslint-disable-next-line
import { Knex } from 'knex'

declare module 'knex/types/tables' {
  export interface Tables {
    users: {
      id: string
      name: string
      email: string
      session_id: string
    }
    meals: {
      id: string
      name: string
      description: string
      created_at: string
      fit: boolean
      user_id: string
    }
  }
}
