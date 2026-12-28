import type { FastifyInstance } from 'fastify'
import { ZodError } from 'zod'
import { AppError } from '../errors/app-error.js'

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error, request, reply) => {
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({ message: error.message })
    }

    if (error instanceof ZodError) {
      const message = error.issues[0]?.message ?? 'Invalid request'

      return reply.status(400).send({ message })
    }

    request.log.error(error)

    return reply.status(500).send({ message: 'Internal server error' })
  })
}
