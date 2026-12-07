import { motion } from 'framer-motion'
import { Flame, Heart, Leaf, Award, ArrowRight } from 'lucide-react'
import Button from '../components/common/Button'
import SectionHeading from '../components/common/SectionHeading'

const values = [
  {
    icon: Leaf,
    title: 'Respect for Ingredients',
    description: 'We believe exceptional cuisine begins with carefully selected ingredients and respect for their natural character.',
  },
  {
    icon: Flame,
    title: 'Passion for Craft',
    description: 'Every technique, preparation and presentation reflects our commitment to culinary excellence.',
  },
  {
    icon: Heart,
    title: 'Hospitality at Heart',
    description: 'We create a welcoming environment where every guest feels valued, comfortable and inspired.',
  },
  {
    icon: Award,
    title: 'Pursuit of Excellence',
    description: 'From the kitchen to the dining room, we strive to make every experience exceptional.',
  },
]

export default function About() {
  return (
    <main className="overflow-hidden bg-ember">
      {/* PAGE HERO */}
      <section className="relative flex min-h-[480px] items-center">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=85"
          alt="Warm and elegant Ember and Oak restaurant dining interior"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-gold">The Story Behind the Experience</p>
          <h1 className="font-heading text-6xl text-cream sm:text-7xl">
            Our <span className="italic text-gold">Story.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
            A passion for flavour, a love for craftsmanship and a belief that
            extraordinary moments begin around the table.
          </p>
        </div>
      </section>

      {/* RESTAURANT HISTORY */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              eyebrow="Who We Are"
              title={<>Rooted in tradition.<br /><span className="italic text-gold">Made for today.</span></>}
            />
            <p className="text-sm leading-8 text-muted">
              Ember & Oak was imagined as a place where food, atmosphere and
              hospitality come together in harmony. Inspired by the warmth of
              traditional cooking and the creativity of contemporary cuisine,
              our concept celebrates the simple beauty of a well-prepared meal.
            </p>
            <p className="mt-5 text-sm leading-8 text-muted">
              Our philosophy is straightforward: respect every ingredient,
              approach every dish with intention and make every guest feel
              genuinely welcome.
            </p>
            <p className="mt-5 text-sm leading-8 text-muted">
              From intimate dinners to meaningful celebrations, we want every
              visit to become a memory worth keeping.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1100&q=85"
              alt="Elegant fine dining setting with beautifully arranged plates"
              loading="lazy"
              className="h-[460px] w-full object-cover sm:h-[550px]"
            />
            <div className="absolute -bottom-7 -right-5 bg-gold px-8 py-7 sm:-right-8">
              <p className="font-heading text-3xl text-ember">Every Detail</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-ember/75">Matters to Us</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-[#202020] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Philosophy"
            title={<>Good food. Honest craft.<br /><span className="italic text-gold">Meaningful moments.</span></>}
            description="Our approach to fine dining is built on four simple beliefs that guide every part of the experience."
            centered
          />

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="border-t border-gold/40 pt-8"
              >
                <Icon size={30} strokeWidth={1.3} className="text-gold" />
                <h3 className="mt-7 font-heading text-xl text-cream">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CHEF INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <SectionHeading
              eyebrow="Behind Every Plate"
              title={<>The hands behind<br /><span className="italic text-gold">the artistry.</span></>}
            />
            <p className="text-sm leading-8 text-muted">
              At the heart of our kitchen is a dedication to thoughtful cooking.
              Our chef-led team brings together classical techniques, seasonal
              inspiration and a curiosity for new flavours.
            </p>
            <p className="mt-5 text-sm leading-8 text-muted">
              Each creation is approached with care, balancing textures,
              ingredients and presentation to deliver a dining experience
              that feels both familiar and surprising.
            </p>
            <div className="mt-9 border-l-2 border-gold pl-5">
              <p className="font-heading text-xl italic text-cream">
                "Great cooking begins with respect for the ingredient."
              </p>
              <p className="mt-3 text-xs uppercase tracking-widest text-gold">Our Kitchen Philosophy</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1100&q=85"
              alt="Professional chef working in a restaurant kitchen"
              loading="lazy"
              className="h-[460px] w-full object-cover sm:h-[550px]"
            />
          </motion.div>
        </div>
      </section>

      {/* FOOD PREPARATION */}
      <section className="grid bg-[#202020] lg:grid-cols-2">
        <div className="min-h-[380px] overflow-hidden lg:min-h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1100&q=85"
            alt="Carefully prepared ingredients in a professional kitchen"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <div className="flex items-center px-7 py-20 sm:px-16 lg:px-20">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-gold">From Source to Plate</p>
            <h2 className="font-heading text-4xl leading-tight text-cream sm:text-5xl">
              Thoughtfully prepared.<br />
              <span className="italic text-gold">Beautifully presented.</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-8 text-muted">
              We celebrate the natural character of fresh ingredients through
              careful preparation, balanced flavours and a thoughtful approach
              to presentation. Nothing on the plate is without purpose.
            </p>
            <Button to="/menu" className="mt-9">
              Discover Our Menu <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* RESTAURANT AMBIENCE */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Atmosphere"
            title={<>A place to <span className="italic text-gold">belong.</span></>}
            description="Warm lighting, thoughtful details and an inviting atmosphere make room for the moments that matter."
            centered
          />
          <div className="grid gap-5 md:grid-cols-3">
            <img
              src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=800&q=85"
              alt="Warm restaurant dining ambience"
              loading="lazy"
              className="h-80 w-full object-cover md:col-span-2"
            />
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85"
              alt="Restaurant interior and dining tables"
              loading="lazy"
              className="h-80 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="border-t border-white/10 bg-[#202020] px-6 py-24 text-center lg:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Our Mission</p>
          <h2 className="mt-7 font-heading text-4xl leading-tight text-cream sm:text-6xl">
            To make every meal an experience <span className="italic text-gold">worth remembering.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-muted">
            Through honest ingredients, creative cuisine and heartfelt hospitality,
            we aim to bring people together around the joy of dining.
          </p>
          <Button to="/reservations" className="mt-10">Experience Ember & Oak <ArrowRight size={16} /></Button>
        </div>
      </section>
    </main>
  )
}
