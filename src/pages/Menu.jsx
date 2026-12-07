import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import { menuItems, menuCategories } from '../data/menuData'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems = useMemo(
    () => activeCategory === 'All'
      ? menuItems
      : menuItems.filter(item => item.category === activeCategory),
    [activeCategory]
  )

  return (
    <main className="min-h-screen bg-ember">
      <section className="relative flex min-h-[430px] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=85"
          alt="Fine dining dishes arranged on an elegant restaurant table"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-gold">A Taste of Excellence</p>
          <h1 className="font-heading text-6xl text-cream sm:text-7xl">Our <span className="italic text-gold">Menu.</span></h1>
          <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
            Discover thoughtfully crafted dishes, inspired by seasonal ingredients
            and a passion for exceptional flavours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
        <SectionHeading
          eyebrow="Explore Our Selection"
          title={<>Made to be <span className="italic text-gold">Savoured.</span></>}
          description="From delicate starters to indulgent desserts, every plate tells a story."
        />

        <div className="mb-12 flex flex-wrap gap-3 border-b border-white/10 pb-8" aria-label="Filter menu by category">
          {menuCategories.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-5 py-3 text-xs font-semibold tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold text-ember'
                  : 'border border-white/15 text-muted hover:border-gold hover:text-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="mb-7 text-xs uppercase tracking-[0.2em] text-muted" aria-live="polite">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
        </p>

        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.045 }}
                  className="group"
                >
                  <div className="relative overflow-hidden bg-charcoal">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/menu-image-fallback.svg' }}
                      loading="lazy"
                      className="h-[250px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[270px]"
                    />
                    <span className="absolute left-4 top-4 bg-ember/90 px-3 py-2 text-[10px] uppercase tracking-widest text-gold">
                      {item.category}
                    </span>
                    {item.vegetarian && (
                      <span className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-ember/90 px-3 py-2 text-[10px] text-green-400">
                        <Leaf size={12} /> Vegetarian
                      </span>
                    )}
                  </div>

                  <div className="border-b border-white/10 py-6">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-heading text-xl text-cream sm:text-2xl">{item.name}</h2>
                      <span className="shrink-0 text-sm font-medium text-gold">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="mt-3 min-h-[52px] text-sm leading-7 text-muted">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="border border-white/10 py-20 text-center">
              <h2 className="font-heading text-3xl text-cream">No dishes found</h2>
              <p className="mt-3 text-sm text-muted">Please choose another category.</p>
              <button onClick={() => setActiveCategory('All')} className="mt-6 text-sm text-gold underline underline-offset-4">
                View all dishes
              </button>
            </div>
          )}
        </AnimatePresence>
      </section>

      <section className="bg-[#202020] px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">An Evening Worth Remembering</p>
        <h2 className="mt-5 font-heading text-4xl text-cream sm:text-5xl">Come, Dine With Us.</h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted">
          Experience our menu in an atmosphere designed for memorable moments.
        </p>
        <Button to="/reservations" className="mt-8">Reserve Your Table <ArrowRight size={16} /></Button>
      </section>
    </main>
  )
}

