import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { Resend } from 'resend'
import pool from '../db'
import { inquirySchema } from '../validation'

const router = Router()

// Limit submissions to 5 every 15 minutes
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    message: 'Too many requests. Please try again later.',
  },
})

// Resend email client (sends over HTTPS, works on Render free plan)
const resend = new Resend(process.env.RESEND_API_KEY)

// Escape HTML
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[char]
  })
}

// Submit enquiry
router.post('/', inquiryLimiter, async (req, res) => {
  try {
    const result = inquirySchema.safeParse(req.body)

    if (!result.success) {
      return res.status(400).json({
        message: 'Please check your submitted information.',
        errors: result.error.flatten(),
      })
    }

    const {
      name,
      email,
      phone,
      projectType,
      message,
    } = result.data

    // Check required email settings
    const receiver = process.env.QUOTE_RECEIVER

    if (!process.env.RESEND_API_KEY || !receiver) {
      console.error('Missing email environment variables')
      return res.status(500).json({
        message: 'Email configuration is incomplete.',
      })
    }

    // Save enquiry in Neon database
    await pool.query(
      `INSERT INTO inquiries
       (name, email, phone, project_type, message)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, phone, projectType, message]
    )

    // Respond immediately after database save
    res.status(201).json({
      message: 'Thank you. We will contact you soon.',
    })

    // Send email in the background
    void resend.emails
      .send({
        from: 'BAZZY-STRUCTURES <onboarding@resend.dev>',
        to: receiver,
        replyTo: email,
        subject: 'New Quote Request - BAZZY-STRUCTURES',
        text: `
New enquiry received.

Name: ${name}
Email: ${email}
Phone: ${phone}
Project Type: ${projectType}

Message:
${message}
        `,
        html: `
          <h2>New BAZZY-STRUCTURES Enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        `,
      })
      .then(({ error }) => {
        if (error) {
          console.error('Failed to send inquiry email:', error)
        } else {
          console.log('Inquiry email sent successfully to:', receiver)
        }
      })
      .catch((emailError) => {
        console.error('Failed to send inquiry email:', emailError)
      })
  } catch (error) {
    console.error('Failed to save inquiry:', error)

    if (!res.headersSent) {
      return res.status(500).json({
        message: 'Something went wrong. Please try again later.',
      })
    }
  }
})

export default router