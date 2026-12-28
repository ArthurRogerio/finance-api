import { usersRepository } from './users.repository.js'

type CreateUserInput = {
  name: string
  email: string
  password: string
}

type PublicUser = {
  id: string
  name: string
  email: string
  createdAt: Date
}

function toPublicUser(user: {
  id: string
  name: string
  email: string
  createdAt: Date
}): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  }
}

export const usersService = {
  async create(input: CreateUserInput): Promise<PublicUser | 'conflict'> {
    const existingUser = await usersRepository.findByEmail(input.email)

    if (existingUser) {
      return 'conflict'
    }

    const user = await usersRepository.create({
      name: input.name,
      email: input.email,
      passwordHash: `fake:${input.password}`,
    })

    return toPublicUser(user)
  },

  async findById(id: string): Promise<PublicUser | null> {
    const user = await usersRepository.findById(id)

    if (!user) {
      return null
    }

    return toPublicUser(user)
  },
}
