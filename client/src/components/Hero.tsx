function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[600px] items-center overflow-hidden bg-dark md:min-h-[700px]"
    >
      <img
        src="/images/hero/hero.jpg"
        alt="Construction and architecture"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-28 lg:pt-40">
        <h1 className="max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl">
          Building Your Vision, Creating the Future.
        </h1>

        <div className="mt-6 flex items-center gap-4">
          <span className="hidden h-px w-16 bg-white/70 sm:block" />
          <p className="max-w-xl text-base text-white md:text-lg">
            Professional Civil Engineering, Architectural Design, and Construction Solutions You Can Trust.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href="#projects"
            className="bg-brand px-8 py-4 text-center text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Explore Our Projects
          </a>
          <a
            href="#contact"
            className="border-2 border-white px-8 py-4 text-center text-sm font-bold text-white transition hover:bg-white hover:text-ink"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero