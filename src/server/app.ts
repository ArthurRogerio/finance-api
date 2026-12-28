import Fastify from 'fastify'

export function buildApp() {
  const app = Fastify({
    logger: true,
  })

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
