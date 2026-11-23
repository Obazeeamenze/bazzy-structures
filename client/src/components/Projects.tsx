function Projects() {
  const images = [1, 2, 3, 4]

  return (
    <section id="projects" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-block border-b-2 border-brand pb-1 text-xs font-bold uppercase text-brand">
            Our Projects
          </p>
          <h2 className="mt-5 text-3xl font-black leading-tight text-ink md:text-4xl">
            Recent Work We Are Proud Of
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {images.map((n) => (
            <div key={n} className="group overflow-hidden bg-soft">
              <img
                src={`/images/projects/project-${n}.jpg`}
                alt={`Project ${n}`}
                className="h-48 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-64 md:h-80"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects