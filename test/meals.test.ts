import { expect, afterAll, beforeAll, describe, it, beforeEach } from 'vitest'
import supertest from 'supertest'
import { app } from '../src/app'
import { execSync } from 'node:child_process'

describe('Meals Routes', () => {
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

  it('should be able to create a new meal for a user', async () => {
    const createUserResponse = await supertest(app.server)
      .post('/users')
      .send({
        name: 'Teste',
        email: 'teste01@gmail.com',
      })
      .expect(201)

    const cookies = createUserResponse.get('Set-Cookie') ?? []

    const createUserMealResponse = await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    expect(createUserMealResponse.body.meal).toEqual(
      expect.objectContaining({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: 1,
      }),
    )
  })

  it('should be able to list all meals for a user', async () => {
    const createUserResponse = await supertest(app.server).post('/users').send({
      name: 'Teste',
      email: 'teste01@gmail.com',
    })

    const cookies = createUserResponse.get('Set-Cookie') ?? []
    await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    const listMealsResponse = await supertest(app.server)
      .get('/meals')
      .set('Cookie', cookies)
      .expect(200)

    expect(listMealsResponse.body.meals).toEqual([
      expect.objectContaining({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: 1,
      }),
    ])
  })

  it('should be able to delete a single meal for a user', async () => {
    const createUserResponse = await supertest(app.server).post('/users').send({
      name: 'Teste',
      email: 'teste01@gmail.com',
    })

    const cookies = createUserResponse.get('Set-Cookie') ?? []
    const createMealResponse = await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    await supertest(app.server)
      .delete(`/meals/${createMealResponse.body.meal.id}`)
      .set('Cookie', cookies)
      .expect(204)
  })

  it('should be able to get a single meal for a user', async () => {
    const createUserResponse = await supertest(app.server).post('/users').send({
      name: 'Teste',
      email: 'teste01@gmail.com',
    })

    const cookies = createUserResponse.get('Set-Cookie') ?? []
    const createMealResponse = await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    const getMealReponse = await supertest(app.server)
      .get(`/meals/${createMealResponse.body.meal.id}`)
      .set('Cookie', cookies)
      .expect(200)

    expect(getMealReponse.body.meal).toEqual(
      expect.objectContaining({
        id: createMealResponse.body.meal.id,
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: 1,
      }),
    )
  })

  it('should be able to get the meal metrics for a user', async () => {
    const createUserResponse = await supertest(app.server).post('/users').send({
      name: 'Teste',
      email: 'teste01@gmail.com',
    })

    const cookies = createUserResponse.get('Set-Cookie') ?? []
    await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 02',
        description: 'Desc 02',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    const getMealReponse = await supertest(app.server)
      .get('/meals/metrics')
      .set('Cookie', cookies)
      .expect(200)

    expect(getMealReponse.body.metrics).toEqual(
      expect.objectContaining({
        totalMeals: 2,
        inDiet: 2,
        notInDiet: 0,
        bestOnDietSequence: 2,
      }),
    )
  })

  it('should be able to update a meal for a user', async () => {
    const createUserResponse = await supertest(app.server).post('/users').send({
      name: 'Teste',
      email: 'teste01@gmail.com',
    })

    const cookies = createUserResponse.get('Set-Cookie') ?? []
    const createMealResponse = await supertest(app.server)
      .post('/meals')
      .set('Cookie', cookies)
      .send({
        name: 'Alimento 01',
        description: 'Desc 01',
        fit: true,
        createdAt: new Date(),
      })
      .expect(201)

    const updateMealResponse = await supertest(app.server)
      .put(`/meals/${createMealResponse.body.meal.id}`)
      .set('Cookie', cookies)
      .send({
        name: 'Alimento Updated',
        description: 'Desc Updated',
        fit: false,
        createdAt: new Date(),
      })
      .expect(200)

    expect(updateMealResponse.body.meal).toEqual(
      expect.objectContaining({
        name: 'Alimento Updated',
        description: 'Desc Updated',
        fit: 0,
      }),
    )
  })
})
