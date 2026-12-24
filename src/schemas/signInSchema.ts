import {z} from "zod"

export const signInSchema = z.object({
    username:z.email("Invalid email address"),
    password:z.string().min(6,"password must be at least 6 characters")
})
