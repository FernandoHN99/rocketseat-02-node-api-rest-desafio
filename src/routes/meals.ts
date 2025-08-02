import { FastifyInstance } from 'fastify'
import z from 'zod'
import { randomUUID } from 'node:crypto'
import { knex } from '../../db/database'
import { checkSessionId } from '../middlewares/check-session-id-exists'

export async function mealsRoutes(app: FastifyInstance) {
  app.addHook('preHandler', async (req, res) => {
    await checkSessionId(req, res)
  })

  app.get('/', async (req, res) => {
    const allMealsUser = await knex('meals')
      .where('user_id', req.user?.id)
      .orderBy('created_at', 'asc')

    return res.status(200).send({ meals: allMealsUser })
  })

  app.post('/', async (req, res) => {
    const createMealSchema = z.object({
      name: z.string(),
      description: z.string(),
      fit: z.boolean(),
      createdAt: z.coerce.date(),
    })

    const resultParse = createMealSchema.safeParse(req.body)
    if (!resultParse.success) {
      return res.status(400).send(JSON.stringify(resultParse.error))
    }

    const { name, description, fit, createdAt } = resultParse.data

    const userCreated = await knex('meals')
      .insert({
        id: randomUUID(),
        name,
        description,
        fit,
        user_id: req.user?.id,
        created_at: createdAt.toISOString(),
      })
      .returning('*')

    return res.status(201).send({ meal: userCreated[0] })
  })

  app.delete('/:id', async (req, res) => {
    const getMealParamsSchema = z.object({
      id: z.string().uuid(),
    })

    const resultParse = getMealParamsSchema.safeParse(req.params)
    if (!resultParse.success) {
      return res.status(400).send(JSON.stringify(resultParse.error))
    }

    const { id } = resultParse.data
    const meal = await knex('meals').delete().where('id', id) // .returning('*') não funciona aqui
    if (meal === 0) {
      return res.status(404).send({ error: 'Meal not found.' })
    }

    return res.status(204).send()
  })

  app.get('/:id', async (req, res) => {
    const getMealParamsSchema = z.object({
      id: z.string().uuid(),
    })

    const resultParse = getMealParamsSchema.safeParse(req.params)
    if (!resultParse.success) {
      return res.status(400).send(JSON.stringify(resultParse.error))
    }

    const { id } = resultParse.data
    const meal = await knex('meals').where('id', id).first()
    if (!meal) {
      return res.status(404).send({ error: 'Meal not found.' })
    }

    return res.status(200).send({ meal })
  })

  app.get('/metrics', async (req, res) => {
    const inDietMealsUser = await knex('meals')
      .where({
        user_id: req.user?.id,
        fit: true,
      })
      .count({ inDiet: 'id' })

    const totalMealsUser = await knex('meals')
      .where('user_id', req.user?.id)
      .orderBy('created_at', 'desc')

    const { bestOnDietSequence } = totalMealsUser.reduce(
      (acc, meal) => {
        if (meal.fit) {
          acc.currentSequence += 1
        } else {
          acc.currentSequence = 0
        }

        if (acc.currentSequence > acc.bestOnDietSequence) {
          acc.bestOnDietSequence = acc.currentSequence
        }

        return acc
      },
      { bestOnDietSequence: 0, currentSequence: 0 },
    )

    const returnMetrics = {
      totalMeals: totalMealsUser.length,
      inDiet: inDietMealsUser[0].inDiet,
      notInDiet: totalMealsUser.length - Number(inDietMealsUser[0].inDiet),
      bestOnDietSequence,
    }

    return res.status(200).send({ metrics: returnMetrics })
  })

  app.put('/:id', async (req, res) => {
    const getMealParamsSchema = z.object({
      id: z.string().uuid(),
    })

    const resultParseParams = getMealParamsSchema.safeParse(req.params)
    if (!resultParseParams.success) {
      return res.status(400).send(JSON.stringify(resultParseParams.error))
    }

    const { id } = resultParseParams.data

    const updateMealSchema = z.object({
      name: z.string(),
      description: z.string(),
      fit: z.boolean(),
      createdAt: z.coerce.date(),
    })

    const resultParseBody = updateMealSchema.safeParse(req.body)
    if (!resultParseBody.success) {
      return res.status(400).send(JSON.stringify(resultParseBody.error))
    }

    const { name, description, fit, createdAt } = resultParseBody.data

    const meal = await knex('meals').where('id', id).first().returning('*')
    if (!meal) {
      return res.status(404).send({ error: 'Meal not found.' })
    }

    const updateMeal = await knex('meals')
      .where('id', id)
      .update({
        name,
        description,
        fit,
        created_at: createdAt.toISOString(),
      })
      .returning('*')

    return res.status(200).send({ meal: updateMeal[0] })
  })
}
