import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  PORT: z.coerce.number().default(5000),
  CLIENT_ORIGIN: z.string().url(),
  DATABASE_URL: z.string().min(30),
})

const parsed = schema.safeParse(process.env)

if (!parsed.success) {
  console.error(
    'Invalid or missing settings in .env:',
    parsed.error.issues.map((i) => i.path.join('.')).join(', ')
  )
  process.exit(1)
}

export const config = parsed.data