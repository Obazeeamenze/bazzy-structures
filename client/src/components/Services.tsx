import { useState } from 'react'
import { services } from '../data/services'

function ServiceImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex h-56 w-full items-center justify-center bg-gray-200 p-4 text-center text-xs font-bold text-red-600">
        Could not load: {src}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
    />
  )
}

function Services() {
  return (
    <section id="services" className="bg-soft py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-block border-b-2 border-brand pb-1 text-xs font-bold uppercase text-brand">
            Our Services
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight text-ink md:text-4xl">
            What We Do Best
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group overflow-hidden bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <ServiceImage src={s.image} alt={s.title} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 text-body">{s.text}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-block text-sm font-bold text-brand transition hover:text-brand-dark"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services 