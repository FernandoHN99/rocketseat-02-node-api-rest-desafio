import { afterAll, beforeAll, describe, it, beforeEach } from 'vitest'
import supertest from 'supertest'
import { app } from '../src/app'
import { execSync } from 'node:child_process'

describe('Users Routes', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  beforeEach(() => {
    execSync('npm run knex migrate:rollback --all')
    execSync('npm run knex migrate:latest')
  })

  it('should be able to create a new user', async () => {
    await supertest(app.server)
      .post('/users')
      .send({
        name: 'Teste',
        email: 'teste01@gmail.com',
      })
      .expect(201)
  })
})
