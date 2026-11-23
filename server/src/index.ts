import express, { NextFunction, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { config } from './config'
import inquiriesRouter from './routes/inquiries'

const app = express()

app.disable('x-powered-by')
app.set('trust proxy', 1)

app.use(helmet())

app.use(
  cors({
    origin: config.CLIENT_ORIGIN,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
    maxAge: 600,
  })
)

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
  })
)

app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/inquiries', inquiriesRouter)

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status =
    typeof err === 'object' && err !== null && typeof (err as { status?: unknown }).status === 'number'
      ? (err as { status: number }).status
      : 500

  if (status >= 400 && status < 500) {
    res.status(status).json({ error: 'Invalid request' })
    return
  }

  console.error('Unexpected server error')
  res.status(500).json({ error: 'Server error' })
})

app.listen(config.PORT, () => {
  console.log(`Server running on http://localhost:${config.PORT}`)
})