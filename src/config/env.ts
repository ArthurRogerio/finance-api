import 'dotenv/config'

function required(name: string): string {
  const value = process.env[name]

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`)
  }

  return value
}

function parsePort(value: string | undefined): number {
  const port = Number(value ?? '3333')

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error('Invalid environment variable: PORT')
  }

  return port
}

export const env = {
  port: parsePort(process.env.PORT),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: required('DATABASE_URL'),
  jwtSecret: required('JWT_SECRET'),
}
