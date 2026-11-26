import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'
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

// Gmail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

// Submit a new enquiry
router.post('/', inquiryLimiter, async (req, res) => {
  try {
    // Validate enquiry information
    const result = inquirySchema.safeParse(req.body)

    if (!result.success) {
      return res.status(400).json({
        message: 'Please check your submitted information.',
        errors: result.error.flatten(),
      })
    }

    const { name, email, phone, projectType, message } = result.data

    // Save enquiry in Neon database
    await pool.query(
      `INSERT INTO inquiries
       (name, email, phone, project_type, message)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, phone, projectType, message]
    )

    // Send enquiry notification to BAZZY-STRUCTURES Gmail
    try {
      await transporter.sendMail({
        from: `"BAZZY-STRUCTURES" <${process.env.EMAIL_USER}>`,
        to: 'bazzystructures36@gmail.com',
        replyTo: email,
        subject: 'New Quote Request - BAZZY-STRUCTURES',

        text: `
New enquiry received from your website.

Name: ${name}
Email: ${email}
Phone: ${phone}
Project Type: ${projectType}

Message:
${message}
        `,

        html: `
          <h2>New BAZZY-STRUCTURES Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Project Type:</strong> ${projectType}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      })

      console.log('Inquiry email sent successfully.')
    } catch (emailError) {
      console.error('Failed to send inquiry email:', emailError)
    }

    return res.status(201).json({
      message: 'Thank you. We will contact you soon.',
    })
  } catch (error) {
    console.error('Failed to save inquiry:', error)

    return res.status(500).json({
      message: 'Something went wrong. Please try again later.',
    })
  }
})

export default router