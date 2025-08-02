import { config } from 'dotenv'
import z from 'zod'

if (process.env.NODE_ENV === 'test') {
  config({ path: '.env.test' })
} else {
  config({ path: '.env' })
}

const envSchema = z.object({
  NODE_ENV: z.enum(['dev', 'test', 'prod']),
  DATABASE_CLIENT: z.enum(['sqlite', 'pg']),
  DATABASE_URL: z.string(),
  SERVER_PORT: z.coerce.number(),
})

const envResultParse = envSchema.safeParse(process.env)

if (!envResultParse.success) {
  throw new Error('!!! Invalid environment variables !!!')
}

const _env = envResultParse.data

export { _env }
