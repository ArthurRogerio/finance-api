import type { FastifyInstance } from 'fastify'
import { usersService } from './users.service.js'

type CreateUserBody = {
  name: string
  email: string
  password: string
}

type UserParams = {
  id: string
}

export async function usersRoutes(app: FastifyInstance) {
  app.post<{ Body: CreateUserBody }>('/', async (request, reply) => {
    const result = await usersService.create(request.body)

    if (result === 'conflict') {
      return reply.status(409).send({ message: 'Email already in use' })
    }

    return reply.status(201).send(result)
  })

  app.get<{ Params: UserParams }>('/:id', async (request, reply) => {
    const user = await usersService.findById(request.params.id)

    if (!user) {
      return reply.status(404).send({ message: 'User not found' })
    }

    return reply.status(200).send(user)
  })
}
