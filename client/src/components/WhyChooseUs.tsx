function WhyChooseUs() {
  const items = [
    { title: 'Professional Expertise', text: 'Experienced engineers and architects on every project.' },
    { title: 'Quality Construction', text: 'Strong materials and strict supervision, always.' },
    { title: 'Reliable Project Delivery', text: 'We finish on time and within the agreed budget.' },
    { title: 'Innovative Designs', text: 'Modern, practical designs made around your needs.' },
    { title: 'Customer Satisfaction', text: 'Clear communication and honest pricing from start to handover.' },
  ]

  return (
    <section className="bg-soft py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-block border-b-2 border-brand pb-1 text-xs font-bold uppercase text-brand">
            Why Choose Us
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight text-ink md:text-4xl">
            Built On Trust And Quality
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="border-l-4 border-brand bg-white p-6 shadow-md">
              <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-body">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs