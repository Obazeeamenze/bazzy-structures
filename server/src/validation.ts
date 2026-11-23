import { z } from 'zod'

export const projectTypes = [
  'Residential Building',
  'Commercial Building',
  'Architectural Design',
  'Structural Engineering',
  'Renovation',
] as const

export const inquirySchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase().email().max(254),
    phone: z.string().trim().regex(/^\+?[0-9\s()-]{7,20}$/),
    projectType: z.enum(projectTypes),
    message: z.string().trim().min(10).max(2000),
    website: z.string().max(200).optional(),
  })
  .strict()