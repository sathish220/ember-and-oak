import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Clock, Users, CheckCircle2, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'

const timeSlots = [
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM',
  '08:00 PM', '08:30 PM', '09:00 PM',
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  occasion: '',
  requests: '',
}

function getLocalDate() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function Reservations() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!/^[+]?[\d\s()-]{7,18}$/.test(form.phone)) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.date) {
      nextErrors.date = 'Please select a date.'
    } else if (form.date < getLocalDate()) {
      nextErrors.date = 'Please select today or a future date.'
    }
    if (!form.time) nextErrors.time = 'Please select a time slot.'

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setSubmitted(true)
  }

  const inputClass =
    'mt-2 w-full border border-white/15 bg-[#151515] px-4 py-3.5 text-sm text-cream outline-none transition-colors placeholder:text-white/30 focus:border-gold'

  const labelClass = 'text-xs uppercase tracking-[0.15em] text-muted'

  return (
    <main className="min-h-screen overflow-hidden bg-ember">
      {/* HERO */}
      <section className="relative flex min-h-[420px] items-center">
        <img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1800&q=85"
          alt="Elegant restaurant table prepared for a special dinner"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            An Evening Worth Remembering
          </p>
          <h1 className="mt-5 font-heading text-6xl text-cream sm:text-7xl">
            Reservations<span className="italic text-gold">.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
            Set aside a moment for exceptional food, thoughtful hospitality
            and meaningful conversations.
          </p>
        </div>
      </section>

      {/* RESERVATION FORM */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Book Your Experience"
              title={<>Your table.<br /><span className="italic text-gold">Your moment.</span></>}
            />
            <p className="text-sm leading-8 text-muted">
              Whether you're planning an intimate dinner, a family gathering
              or a special celebration, we'd love to make the occasion memorable.
            </p>

            <div className="mt-12 space-y-8 border-t border-white/10 pt-9">
              <div className="flex gap-5">
                <Clock className="shrink-0 text-gold" size={23} />
                <div>
                  <h3 className="font-heading text-lg text-cream">Opening Hours</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Monday – Friday: 12 PM – 10 PM<br />
                    Saturday – Sunday: 12 PM – 11 PM
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <Users className="shrink-0 text-gold" size={23} />
                <div>
                  <h3 className="font-heading text-lg text-cream">Group Dining</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Planning a gathering for more than six guests?
                    Include your details in the special requests field.
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <CalendarDays className="shrink-0 text-gold" size={23} />
                <div>
                  <h3 className="font-heading text-lg text-cream">Plan Ahead</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Choose your preferred date and time to prepare your
                    reservation request.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85"
                alt="Beautiful restaurant dining room"
                loading="lazy"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-white/10 bg-[#202020] p-6 sm:p-10"
          >
            {submitted ? (
              <div className="flex min-h-[600px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={58} className="text-gold" strokeWidth={1.2} />
                <p className="mt-7 text-xs uppercase tracking-[0.25em] text-gold">
                  Request Prepared
                </p>
                <h2 className="mt-4 font-heading text-4xl text-cream">
                  Thank You, {form.name.split(' ')[0]}!
                </h2>
                <p className="mt-5 max-w-md text-sm leading-8 text-muted">
                  Your reservation form has been completed successfully.
                  This is a website demonstration, so no actual reservation
                  has been sent or confirmed.
                </p>

                <div className="mt-8 w-full max-w-sm border border-white/10 p-6 text-left">
                  <p className="text-xs uppercase tracking-widest text-gold">Your Request Details</p>
                  <p className="mt-4 text-sm text-cream">{form.date} · {form.time}</p>
                  <p className="mt-2 text-sm text-muted">{form.guests} guests</p>
                  <p className="mt-2 text-sm text-muted">{form.email}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setErrors({})
                    setSubmitted(false)
                  }}
                  className="mt-9 border border-gold px-7 py-3 text-xs uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-ember"
                >
                  Make Another Request
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.25em] text-gold">
                  Reservation Details
                </p>
                <h2 className="mt-4 font-heading text-3xl text-cream">
                  Book a Table
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Fill in your details and preferred dining time.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-6">
                  <div>
                    <label htmlFor="name" className={labelClass}>Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className={inputClass}
                    />
                    {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className={labelClass}>Email Address *</label>
                      <input
                        id="email"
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
                      <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={updateField}
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        className={inputClass}
                      />
                      {errors.phone && <p className="mt-2 text-xs text-red-400">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="date" className={labelClass}>Date *</label>
                      <input
                        id="date"
                        type="date"
                        name="date"
                        min={getLocalDate()}
                        value={form.date}
                        onChange={updateField}
                        className={inputClass}
                      />
                      {errors.date && <p className="mt-2 text-xs text-red-400">{errors.date}</p>}
                    </div>
                    <div>
                      <label htmlFor="guests" className={labelClass}>Number of Guests</label>
                      <select
                        id="guests"
                        name="guests"
                        value={form.guests}
                        onChange={updateField}
                        className={inputClass}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                          <option key={number} value={String(number)}>
                            {number} {number === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="time" className={labelClass}>Preferred Time *</label>
                    <select
                      id="time"
                      name="time"
                      value={form.time}
                      onChange={updateField}
                      className={inputClass}
                    >
                      <option value="">Choose a time slot</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                    {errors.time && <p className="mt-2 text-xs text-red-400">{errors.time}</p>}
                  </div>

                  <div>
                    <label htmlFor="occasion" className={labelClass}>Occasion</label>
                    <select
                      id="occasion"
                      name="occasion"
                      value={form.occasion}
                      onChange={updateField}
                      className={inputClass}
                    >
                      <option value="">Select an occasion (optional)</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Business Dinner">Business Dinner</option>
                      <option value="Family Gathering">Family Gathering</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="requests" className={labelClass}>Special Requests</label>
                    <textarea
                      id="requests"
                      name="requests"
                      value={form.requests}
                      onChange={updateField}
                      rows={4}
                      maxLength={500}
                      placeholder="Dietary preferences, seating requests or anything else..."
                      className={`${inputClass} resize-y`}
                    />
                    <p className="mt-2 text-right text-xs text-muted">
                      {form.requests.length}/500
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ember transition-colors hover:bg-cream"
                  >
                    Submit Reservation Request <ArrowRight size={16} />
                  </button>

                  <p className="text-center text-xs leading-6 text-muted">
                    Demo form only. Submitting will not create or confirm a real booking.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
