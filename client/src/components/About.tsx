function About() {
  const features = [
    {
      title: 'Creative Plan & Design',
      text: 'Smart architectural plans and designs made around your needs, your budget and your land.',
    },
    {
      title: 'Quality Construction',
      text: 'Strong materials, skilled workers and strict supervision on every project we deliver.',
    },
    {
      title: 'Engineering Techniques',
      text: 'Modern civil and structural engineering methods that keep every building safe and lasting.',
    },
    {
      title: 'Dedicated To Our Clients',
      text: 'Clear communication, honest pricing and reliable delivery from the first meeting to handover.',
    },
  ]

  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="inline-block border-b-2 border-brand pb-1 text-xs font-bold uppercase text-brand">
              About
            </p>
            <h2 className="mt-5 text-3xl font-black leading-tight text-ink md:text-4xl">
              Developing A Relationship With Concrete.
            </h2>
            <p className="mt-6 leading-8 text-body">
              BAZZY-STRUCTURES is a civil engineering and architecture company dedicated to
              turning ideas into strong, beautiful buildings. From the first sketch to the final
              handover, we combine solid engineering with creative design, so every project is
              safe, stylish and delivered on time.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-extrabold text-ink">Our Mission</h3>
                <p className="mt-2 text-sm leading-7 text-body">
                  To deliver safe, high-quality and affordable structures that exceed our clients&apos; expectations.
                </p>
              </div>
              <div>
                <h3 className="font-extrabold text-ink">Our Vision</h3>
                <p className="mt-2 text-sm leading-7 text-body">
                  To be a trusted name in civil engineering and architecture, building the future of our communities.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#services"
                className="bg-brand px-8 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                Read More
              </a>
              <a
                href="#contact"
                className="border-2 border-brand px-8 py-3 text-center text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/about/photo.jpg"
              alt="BAZZY-STRUCTURES founder"
              className="h-auto max-h-[640px] w-auto max-w-full rounded shadow-xl"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title}>
              <div className="h-1 w-10 bg-brand" />
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-ink">{f.title}</h3>
              <p className="mt-3 text-sm leading-7 text-body">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About