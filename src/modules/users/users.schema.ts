import { z } from 'zod'

export const createUserSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.email('Invalid email'),
  password: z.string().min(8, 'Password must have at least 8 characters'),
})

export type CreateUserInput = z.infer<typeof createUserSchema>
