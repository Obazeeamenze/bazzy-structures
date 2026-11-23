import { useEffect, useState } from 'react'
import { navLinks } from '../data/navLinks'

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    navLinks.forEach((link) => {
      const el = document.getElementById(link.href.slice(1))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div
        className={`transition-colors duration-300 ${
          scrolled || open ? 'bg-dark shadow-lg' : 'bg-linear-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:py-5">
          <a href="#home" className="text-2xl font-black tracking-tight text-white md:text-3xl">
            BAZZY-<span className="text-brand">STRUCTURES</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition hover:text-brand ${
                  active === link.href ? 'text-brand' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Get a Quote
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 px-6 pb-6 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`border-b border-white/10 py-3 text-sm font-semibold hover:text-brand ${
                  active === link.href ? 'text-brand' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 bg-brand px-6 py-3 text-center text-sm font-bold text-white"
            >
              Get a Quote
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header