import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import pool from '../db'
import { inquirySchema } from '../validation'

const router = Router()

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
})

router.post('/', inquiryLimiter, async (req, res) => {
  // Honeypot: real visitors never fill this hidden field, bots do.
  if (typeof req.body?.website === 'string' && req.body.website.length > 0) {
    res.status(201).json({ message: 'Thank you. We will contact you soon.' })
    return
  }

  const result = inquirySchema.safeParse(req.body)

  if (!result.success) {
    const fields = [...new Set(result.error.issues.map((i) => String(i.path[0])))]
    res.status(400).json({ error: 'Please check your details and try again.', fields })
    return
  }

  const { name, email, phone, projectType, message } = result.data

  try {
    await pool.query(
      'INSERT INTO inquiries (name, email, phone, project_type, message) VALUES ($1, $2, $3, $4, $5)',
      [name, email, phone, projectType, message]
    )
    res.status(201).json({ message: 'Thank you. We will contact you soon.' })
  } catch (error) {
    console.error('Failed to save inquiry:', error instanceof Error ? error.message : 'unknown')
    res.status(500).json({ error: 'Something went wrong. Please try again later.' })
  }
})

export default router