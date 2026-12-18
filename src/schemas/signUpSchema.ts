import {email, z} from 'zod'

export const usernameValidation = z
    .string()
    .min(2,"Username must be atleast 2 characters")
    .max(20,"Username must be no more than 20 Characters")
    .regex(/^[a-zA-Z0-9_]+$/,"Username should not contain special Characters")

export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.email("Please enter a valid email address"),
    password: z.string().min(6,"password must be atleast 6 characters")
})