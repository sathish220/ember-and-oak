import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Camera,
  Users,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const inputClass =
    'mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-cream outline-none transition-colors placeholder:text-white/30 focus:border-gold'

  const labelClass = 'text-xs uppercase tracking-[0.15em] text-muted'

  return (
    <main className="min-h-screen overflow-hidden bg-ember">
      {/* HERO */}
      <section className="relative flex min-h-[420px] items-center">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1800&q=85"
          alt="Restaurant dining atmosphere"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            We'd Love to Hear From You
          </p>
          <h1 className="mt-5 font-heading text-6xl text-cream sm:text-7xl">
            Get in <span className="italic text-gold">Touch.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
            Questions, celebrations or simply a hello. We're always happy
            to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Contact Information"
            title={<>Let's start a <span className="italic text-gold">conversation.</span></>}
            description="Find us, call us or send us a message. We look forward to connecting with you."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="https://maps.google.com/?q=Chennai,Tamil+Nadu,India"
              target="_blank"
              rel="noreferrer"
              className="border border-white/10 bg-[#202020] p-7 transition-colors hover:border-gold/60"
            >
              <MapPin size={25} className="text-gold" strokeWidth={1.4} />
              <h3 className="mt-6 font-heading text-xl text-cream">Our Location</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Chennai, Tamil Nadu<br />India
              </p>
            </a>

            <a
              href="tel:+919876543210"
              className="border border-white/10 bg-[#202020] p-7 transition-colors hover:border-gold/60"
            >
              <Phone size={25} className="text-gold" strokeWidth={1.4} />
              <h3 className="mt-6 font-heading text-xl text-cream">Call Us</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                +91 98765 43210<br />For enquiries and assistance
              </p>
            </a>

            <a
              href="mailto:hello@emberandoak.com"
              className="border border-white/10 bg-[#202020] p-7 transition-colors hover:border-gold/60"
            >
              <Mail size={25} className="text-gold" strokeWidth={1.4} />
              <h3 className="mt-6 font-heading text-xl text-cream">Email Us</h3>
              <p className="mt-3 break-all text-sm leading-7 text-muted">
                hello@emberandoak.com<br />We'd love to hear from you
              </p>
            </a>

            <div className="border border-white/10 bg-[#202020] p-7">
              <Clock size={25} className="text-gold" strokeWidth={1.4} />
              <h3 className="mt-6 font-heading text-xl text-cream">Opening Hours</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                Mon – Fri: 12 PM – 10 PM<br />
                Sat – Sun: 12 PM – 11 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE FORM */}
      <section className="bg-[#202020] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="Send Us a Message"
              title={<>Every great experience<br />starts with a <span className="italic text-gold">hello.</span></>}
            />
            <p className="max-w-lg text-sm leading-8 text-muted">
              Have a question about dining, private gatherings or something
              else? Leave us a message using the form. We appreciate your interest.
            </p>

            <div className="mt-10 flex gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Camera"
                className="flex h-12 w-12 items-center justify-center border border-white/20 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <Camera size={19} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Users"
                className="flex h-12 w-12 items-center justify-center border border-white/20 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <Users size={19} />
              </a>
            </div>

            <div className="mt-12 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=85"
                alt="Warm restaurant interior"
                loading="lazy"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-white/10 bg-[#151515] p-6 sm:p-10"
          >
            {submitted ? (
              <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={56} className="text-gold" strokeWidth={1.3} />
                <p className="mt-7 text-xs uppercase tracking-[0.25em] text-gold">
                  Message Prepared
                </p>
                <h2 className="mt-4 font-heading text-4xl text-cream">
                  Thank You!
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-8 text-muted">
                  Your enquiry form has been completed successfully.
                  This is a frontend demonstration; no message has been sent
                  to a restaurant inbox.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setErrors({})
                    setSubmitted(false)
                  }}
                  className="mt-8 border border-gold px-7 py-3 text-xs uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-ember"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.25em] text-gold">
                  Write to Us
                </p>
                <h2 className="mt-4 font-heading text-3xl text-cream">
                  Send an Enquiry
                </h2>

                <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-6">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>Your Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="Enter your name"
                      autoComplete="name"
                      className={inputClass}
                    />
                    {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClass}>Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={inputClass}
                    />
                    {errors.email && <p className="mt-2 text-xs text-red-400">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className={labelClass}>Subject *</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={updateField}
                      placeholder="How can we help?"
                      className={inputClass}
                    />
                    {errors.subject && <p className="mt-2 text-xs text-red-400">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>Your Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={1000}
                      value={form.message}
                      onChange={updateField}
                      placeholder="Write your message here..."
                      className={`${inputClass} resize-y`}
                    />
                    {errors.message && <p className="mt-2 text-xs text-red-400">{errors.message}</p>}
                    <p className="mt-2 text-right text-xs text-muted">
                      {form.message.length}/1000
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ember transition-colors hover:bg-cream"
                  >
                    Submit Enquiry <ArrowRight size={16} />
                  </button>

                  <p className="text-center text-xs text-muted">
                    Demonstration form. No email will be sent.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Find Us"
            title={<>Come on in. <span className="italic text-gold">Stay awhile.</span></>}
            description="Our concept location is set in Chennai, Tamil Nadu."
            centered
          />

          <div className="mt-12 overflow-hidden border border-white/10">
            <iframe
              title="Map showing Chennai, Tamil Nadu"
              src="https://www.google.com/maps?q=Chennai,Tamil%20Nadu,India&output=embed"
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full grayscale"
            />
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            Concept location for this website demonstration. No physical restaurant address is being represented.
          </p>
        </div>
      </section>
    </main>
  )
}



