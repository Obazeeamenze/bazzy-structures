import { useState } from 'react'
import type { FormEvent } from 'react'

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

type Status = 'idle' | 'sending' | 'success' | 'error'

const projectTypes = [
  'Residential Building',
  'Commercial Building',
  'Architectural Design',
  'Structural Engineering',
  'Renovation',
]

const fieldClass =
  'w-full border border-gray-300 px-4 py-3 outline-none focus:border-brand'

function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      projectType: String(data.get('projectType') ?? ''),
      message: String(data.get('message') ?? ''),
      website: String(data.get('website') ?? ''),
    }

    setStatus('sending')
    setFeedback('')

    try {
      const res = await fetch(`${API_URL}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = await res.json().catch(() => ({}))

      if (res.ok) {
        setStatus('success')
        setFeedback(body.message ?? 'Thank you. We will contact you soon.')
        form.reset()
      } else {
        setStatus('error')
        setFeedback(
          body.message ?? body.error ?? 'Something went wrong. Please try again.'
        )
      }
    } catch {
      setStatus('error')