import { useState } from 'react'
import type { FormEvent } from 'react'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000'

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
        setFeedback(body.error ?? 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setFeedback('Could not reach the server. Please try again later.')
    }
  }

  return (
    <section id="contact" className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="flex items-center justify-center bg-soft p-6">
          <img
            src="/images/contact/contact.jpg"
            alt="Engineer on site"
            className="h-auto max-h-[700px] w-auto max-w-full"
          />
        </div>

        <div className="px-6 py-16 md:px-12 lg:px-16">
          <p className="inline-block border-b-2 border-brand pb-1 text-xs font-bold uppercase text-brand">
            Contact
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight text-ink md:text-4xl">
            Get a Free Quote
          </h2>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              placeholder="Your Name"
              className={fieldClass}
            />
            <input
              name="email"
              type="email"
              required
              maxLength={254}
              placeholder="Email Address"
              className={fieldClass}
            />
            <input
              name="phone"
              type="tel"
              required
              maxLength={20}
              placeholder="Phone Number"
              className={fieldClass}
            />
            <select
              name="projectType"
              required
              defaultValue={projectTypes[0]}
              className={`${fieldClass} text-body`}
            >
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={4}
              placeholder="Your Message"
              className={fieldClass}
            />

            {/* Spam trap: hidden from real visitors, bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-brand px-8 py-4 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? 'Sending...' : 'Submit'}
            </button>

            {feedback && (
              <p
                role="status"
                className={`text-sm font-semibold ${
                  status === 'success' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact