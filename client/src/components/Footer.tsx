function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Civil Engineering',
    'Architectural Design',
    'Building Construction',
    'Structural Engineering',
    'Project Management',
    'Renovation and Remodeling',
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      icon: 'F',
      href: 'https://www.facebook.com/sammyda.prince.1',
    },
    {
      name: 'X',
      icon: 'X',
      href: 'https://x.com/samuelobazee1',
    },
    {
      name: 'WhatsApp',
      icon: 'W',
      href: 'https://wa.me/2348142069997',
    },
  ];

  return (
    <footer className="bg-dark text-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">

        {/* Company Information */}
        <div>
          <a
            href="#home"
            className="text-2xl font-black text-white"
          >
            BAZZY-
            <span className="text-brand">STRUCTURES</span>
          </a>

          <p className="mt-4 text-sm leading-7">
            Civil Engineering &amp; Architecture.
            Building your vision and creating the
            future through quality construction and
            innovative designs.
          </p>

          {/* Social Media Links */}
          <div className="mt-5 flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-sm font-bold text-white transition hover:border-brand hover:bg-brand hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold text-white">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-bold text-white">
            Our Services
          </h3>

          <ul className="mt-4 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  className="cursor-pointer transition hover:text-brand"
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-sm font-bold text-white">
            Contact Us
          </h3>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href="tel:+2348157820495"
                className="transition hover:text-brand"
              >
                +234 8157820495
              </a>
            </li>

            <li>
              <a
                href="mailto:info@bazzy-structures.com"
                className="transition hover:text-brand"
              >
                info@bazzy-structures.com
              </a>
            </li>

            <li>
              Benin City, Edo State, Nigeria
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 px-6 py-6 text-center text-xs">
        &copy; {new Date().getFullYear()} BAZZY-STRUCTURES.
        All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;