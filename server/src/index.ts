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

// BAZZY-STRUCTURES backend URL
const API_URL = 'https://bazzy-structures.onrender.com'

// Allowed frontend origins
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'https://bazzy-structures-web.vercel.app',
]

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin)
      ) {
        callback(null, true)
      } else {
        callback(new Error('Origin not allowed by CORS'))
      }
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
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

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Inquiry routes
app.use('/api/inquiries', inquiriesRouter)

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use(
  (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const status =
      typeof err === 'object' &&
      err !== null &&
      typeof (err as { status?: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500

    if (status >= 400 && status < 500) {
      res.status(status).json({ error: 'Invalid request' })
      return
    }

    console.error('Unexpected server error')
    res.status(500).json({ error: 'Server error' })
  }
)

// Start server using Render's assigned port
app.listen(config.PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${config.PORT}`)
})