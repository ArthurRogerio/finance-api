import type { FastifyInstance } from 'fastify'
import { usersService } from './users.service.js'
import { createUserSchema } from './users.schema.js'

type UserParams = {
  id: string
}

export async function usersRoutes(app: FastifyInstance) {
  app.post('/', async (request, reply) => {
    const body = createUserSchema.parse(request.body)
    const user = await usersService.create(body)

    return reply.status(201).send(user)
  })

  app.get<{ Params: UserParams }>('/:id', async (request) => {
    return usersService.findById(request.params.id)
  })
}
