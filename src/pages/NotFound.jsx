import { motion } from 'framer-motion'
import { Home, Utensils, ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-ember px-6 py-24 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-2xl"
      >
        <Utensils size={34} strokeWidth={1.2} className="mx-auto text-gold" />

        <p className="mt-8 text-xs uppercase tracking-[0.4em] text-gold">
          A Little Detour
        </p>

        <h1 className="mt-4 font-heading text-[110px] leading-none text-cream sm:text-[160px]">
          404<span className="text-gold">.</span>
        </h1>

        <h2 className="mt-6 font-heading text-3xl text-cream sm:text-4xl">
          This page isn't on our menu.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-muted">
          It looks like this page has wandered off. Let's get you back to
          something worth exploring.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-widest text-ember transition-colors hover:bg-cream"
          >
            <Home size={16} /> Back Home
          </Link>

          <Link
            to="/menu"
            className="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-xs uppercase tracking-widest text-cream transition-colors hover:border-gold hover:text-gold"
          >
            Explore Menu <Utensils size={16} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-9 inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-gold"
        >
          <ArrowLeft size={14} /> Go back to previous page
        </button>
      </motion.div>
    </main>
  )
}
