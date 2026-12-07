import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Star, Leaf, ChefHat, HeartHandshake, Utensils } from 'lucide-react'
import Button from '../components/common/Button'
import SectionHeading from '../components/common/SectionHeading'

const dishes = [
  {
    name: 'Truffle Mushroom Risotto',
    category: 'Chef Recommended',
    description: 'Creamy Arborio rice, wild mushrooms, parmesan and aromatic black truffle.',
    price: '₹850',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900&q=85',
  },
  {
    name: 'Herb Crusted Salmon',
    category: 'Signature Main',
    description: 'Pan-seared salmon with seasonal greens and a delicate lemon butter sauce.',
    price: '₹1,250',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=85',
  },
  {
    name: 'Wild Berry Panna Cotta',
    category: 'Sweet Ending',
    description: 'Silky vanilla panna cotta finished with fresh berries and berry coulis.',
    price: '₹450',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=85',
  },
]

const features = [
  { icon: Leaf, title: 'Fresh Ingredients', description: 'Seasonal produce and carefully sourced ingredients bring every dish to life.' },
  { icon: ChefHat, title: 'Expert Chefs', description: 'Our culinary team combines creativity, precision and passion in every plate.' },
  { icon: Utensils, title: 'Unique Dining', description: 'Thoughtful flavours and beautiful presentation create a memorable experience.' },
  { icon: HeartHandshake, title: 'Warm Hospitality', description: 'Every guest is welcomed with genuine care and attention to detail.' },
]

const testimonials = [
  { name: 'Ananya Sharma', role: 'Food Enthusiast', quote: 'An absolutely beautiful dining experience. Every dish was thoughtfully prepared, and the atmosphere made the evening unforgettable.' },
  { name: 'Arjun Mehta', role: 'Regular Guest', quote: 'The perfect balance of exceptional food, elegant interiors and wonderful hospitality. A place I would happily return to.' },
  { name: 'Priya Raman', role: 'Guest', quote: 'From the first course to dessert, everything felt special. The attention to detail is what makes this restaurant stand out.' },
]

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-ember">
      {/* HERO */}
      <section className="relative flex min-h-[760px] items-center md:min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=90"
          alt="Elegant fine dining restaurant interior"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-black/10" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={reveal}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 lg:px-10"
        >
          <p className="mb-7 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-gold">
            <span className="h-px w-12 bg-gold" />
            An Artful Dining Experience
          </p>
          <h1 className="max-w-4xl font-heading text-5xl leading-[1.12] text-cream sm:text-6xl md:text-7xl lg:text-8xl">
            Where Flavour
            <br />
            Meets <span className="italic text-gold">Elegance.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-8 text-white/75 sm:text-base">
            Discover a world of thoughtfully crafted cuisine, exceptional ingredients
            and unforgettable moments at Ember & Oak.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/menu">Explore Our Menu <ArrowRight size={16} /></Button>
            <Button to="/reservations" variant="outline" className="border-white/60 text-white hover:border-gold hover:text-ember">
              Reserve a Table
            </Button>
          </div>
          <div className="mt-20 hidden items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-white/60 sm:flex">
            <span className="h-px w-12 bg-gold" />
            A celebration of taste, crafted with passion
          </div>
        </motion.div>

        <div className="absolute bottom-10 right-10 hidden text-right md:block">
          <p className="font-heading text-2xl italic text-cream">Est. with passion</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-gold">Ember & Oak</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <SectionHeading
              eyebrow="Our Story"
              title={<>More than a meal.<br /><span className="italic text-gold">A lasting memory.</span></>}
            />
            <p className="max-w-xl text-sm leading-8 text-muted">
              At Ember & Oak, we believe dining is an experience that brings people
              together. Inspired by seasonal ingredients and timeless culinary
              traditions, our kitchen creates dishes that celebrate flavour,
              craftsmanship and creativity.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-8 text-muted">
              Every detail, from the first welcome to the final course, is thoughtfully
              designed to make your time with us extraordinary.
            </p>
            <Button to="/about" variant="outline" className="mt-9">
              Discover Our Story <ArrowUpRight size={16} />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1100&q=85"
              alt="Beautifully presented fine dining table"
              loading="lazy"
              className="h-[460px] w-full object-cover sm:h-[560px]"
            />
            <div className="absolute -bottom-7 -left-5 border border-gold/50 bg-ember px-8 py-6 sm:-left-8">
              <p className="font-heading text-4xl text-gold">01</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-cream">Passion in Every Detail</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="bg-[#1C1C1C] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="From Our Kitchen"
              title={<>The Art of <span className="italic text-gold">Fine Dining.</span></>}
              description="A curated selection of our kitchen's signature creations, prepared with passion and the finest ingredients."
            />
            <Button to="/menu" variant="outline" className="mb-12 shrink-0">
              View Full Menu <ArrowUpRight size={16} />
            </Button>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {dishes.map((dish, index) => (
              <motion.article
                key={dish.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.65 }}
                className="group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="h-[290px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[330px]"
                  />
                  <span className="absolute left-5 top-5 bg-ember/90 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-gold">
                    {dish.category}
                  </span>
                </div>
                <div className="border-b border-white/10 py-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading text-2xl text-cream">{dish.name}</h3>
                    <span className="shrink-0 text-sm text-gold">{dish.price}</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">{dish.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Ember & Oak Difference"
            title={<>Crafted with care.<br /><span className="italic text-gold">Served with soul.</span></>}
            description="Great dining is about more than what's on the plate. It's about every detail that comes together to create something special."
            centered
          />
          <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-t border-gold/40 pt-7"
              >
                <Icon size={30} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-7 font-heading text-xl text-cream">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHEF SPECIAL */}
      <section className="grid bg-[#202020] lg:grid-cols-2">
        <div className="min-h-[420px] overflow-hidden lg:min-h-[650px]">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=85"
            alt="Chef's special grilled gourmet dish"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <div className="flex items-center px-7 py-20 sm:px-16 lg:px-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-gold">A Culinary Masterpiece</p>
            <h2 className="font-heading text-4xl leading-tight text-cream sm:text-5xl">
              The Chef's <span className="italic text-gold">Special.</span>
            </h2>
            <h3 className="mt-8 font-heading text-2xl text-cream">Oak-Grilled Tenderloin</h3>
            <p className="mt-5 max-w-md text-sm leading-8 text-muted">
              Perfectly grilled tenderloin, infused with aromatic herbs, served with
              roasted seasonal vegetables and our signature red wine reduction.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <span className="font-heading text-3xl text-gold">₹1,650</span>
              <span className="h-px w-16 bg-gold/50" />
              <span className="text-xs uppercase tracking-widest text-muted">Chef's Selection</span>
            </div>
            <Button to="/menu" className="mt-10">Explore the Menu <ArrowRight size={16} /></Button>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Guest Experiences"
            title={<>Words from our <span className="italic text-gold">Guests.</span></>}
            description="The moments that matter most are the ones we share. Here's what our guests have to say."
            centered
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="border border-white/10 bg-[#1C1C1C] p-8 sm:p-10"
              >
                <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} size={14} fill="currentColor" />)}
                </div>
                <p className="mt-7 font-heading text-xl italic leading-8 text-cream">"{item.quote}"</p>
                <div className="mt-9 border-t border-white/10 pt-6">
                  <p className="text-sm font-semibold text-cream">{item.name}</p>
                  <p className="mt-1 text-xs text-muted">{item.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="relative overflow-hidden px-6 py-28 text-center lg:py-36">
        <img
          src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=1800&q=85"
          alt="Elegant restaurant dining atmosphere"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-gold">An Evening to Remember</p>
          <h2 className="font-heading text-5xl leading-tight text-cream sm:text-6xl lg:text-7xl">
            Your Table <span className="italic text-gold">Awaits.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
            Make time for extraordinary flavours, beautiful moments and unforgettable company.
          </p>
          <Button to="/reservations" className="mt-10">Reserve Your Experience <ArrowRight size={16} /></Button>
        </motion.div>
      </section>
    </main>
  )
}
