function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 md:py-28">
      <img
        src="/images/hero/testimonials-bg.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-bold uppercase text-brand">Our Happy Clients</p>
        <h2 className="mt-3 text-3xl font-black text-white">Testimonials</h2>
        <p className="mt-6 text-6xl font-black leading-none text-brand">&ldquo;</p>
        <p className="mt-2 text-lg leading-8 text-white">
          BAZZY-STRUCTURES delivered our building on time and exactly as designed. The team was
          professional, honest and easy to work with from start to finish.
        </p>
        <p className="mt-6 text-sm font-bold uppercase text-brand">BAZZY-STRUCTURES</p>
      </div>
    </section>
  )
}

export default Testimonials