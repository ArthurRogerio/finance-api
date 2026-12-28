import { prisma } from '../../database/prisma.js'

type CreateUserData = {
  name: string
  email: string
  passwordHash: string
}

export const usersRepository = {
  findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
    })
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    })
  },

  create(data: CreateUserData) {
    return prisma.user.create({
      data,
    })
  },
}
