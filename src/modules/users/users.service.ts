import bcrypt from 'bcrypt'
import { ConflictError, NotFoundError } from '../../errors/app-error.js'
import { usersRepository } from './users.repository.js'
import type { CreateUserInput } from './users.schema.js'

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
  async create(input: CreateUserInput): Promise<PublicUser> {
    const existingUser = await usersRepository.findByEmail(input.email)

    if (existingUser) {
      throw new ConflictError('Email already in use')
    }

    const passwordHash = await bcrypt.hash(input.password, 10)

    const user = await usersRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
    })

    return toPublicUser(user)
  },

  async findById(id: string): Promise<PublicUser> {
    const user = await usersRepository.findById(id)

    if (!user) {
      throw new NotFoundError('User not found')
    }

    return toPublicUser(user)
  },
}
