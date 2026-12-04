const WHATSAPP_NUMBER = '2348142069997'
const FACEBOOK_URL = 'https://www.facebook.com/sammyda.prince.1'
const TWITTER_URL ='https://x.com/samuelobazee1'

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello BAZZY-STRUCTURES, Start Your Project With Us Today!'
)}`

const linkClass =
  'block w-full border border-gray-300 px-6 py-4 text-center text-sm font-bold text-ink transition hover:border-brand hover:text-brand sm:w-72'

function Contact() {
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
            Start Your Project With Us Today!
          </h2>
          <p className="mt-4 text-body">
            Message us on any of the platforms below and we will respond as soon as possible.
          </p>

          <div className="mt-8 space-y-4">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Chat on WhatsApp
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Message on Facebook
            </a>
            <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Message on Twitter (X)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact