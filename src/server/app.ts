import Fastify from 'fastify'
import { usersRoutes } from '../modules/users/users.routes.js'
import { registerErrorHandler } from '../plugins/error-handler.js'
import prismaPlugin from '../plugins/prisma.js'

export function buildApp() {
  const app = Fastify({
    logger: true,
  })

  registerErrorHandler(app)
  app.register(prismaPlugin)
  app.register(usersRoutes, { prefix: '/users' })

  app.get('/', async () => {
    return {
      name: 'finance-api',
      message: 'API de finanças pessoais',
    }
  })

  app.get('/health', async (_request, reply) => {
    return reply.status(200).send({ status: 'ok' })
  })

  return app
}
