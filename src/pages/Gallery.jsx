import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'

const galleryImages = [
  {
    id: 1,
    category: 'Food',
    title: 'The Art of Plating',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1100&q=85',
  },
  {
    id: 2,
    category: 'Interior',
    title: 'An Intimate Setting',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1100&q=85',
  },
  {
    id: 3,
    category: 'Food',
    title: 'Flavours in Harmony',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1100&q=85',
  },
  {
    id: 4,
    category: 'Experience',
    title: 'Moments Around the Table',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1100&q=85',
  },
  {
    id: 5,
    category: 'Food',
    title: 'A Sweet Finish',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1100&q=85',
  },
  {
    id: 6,
    category: 'Interior',
    title: 'The Dining Room',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1100&q=85',
  },
  {
    id: 7,
    category: 'Food',
    title: 'Fresh from the Kitchen',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1100&q=85',
  },
  {
    id: 8,
    category: 'Experience',
    title: 'An Evening to Remember',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1100&q=85',
  },
  {
    id: 9,
    category: 'Food',
    title: 'A Taste of Elegance',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1100&q=85',
  },
  {
    id: 10,
    category: 'Interior',
    title: 'Warm and Welcoming',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1100&q=85',
  },
  {
    id: 11,
    category: 'Food',
    title: 'Crafted with Care',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1100&q=85',
  },
  {
    id: 12,
    category: 'Experience',
    title: 'Gather and Celebrate',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1100&q=85',
  },
]

const categories = ['All', 'Food', 'Interior', 'Experience']

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = galleryImages.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  )

  const currentIndex = selectedImage
    ? filteredImages.findIndex((item) => item.id === selectedImage.id)
    : -1

  const closeLightbox = useCallback(() => {
    setSelectedImage(null)
  }, [])

  const showNext = useCallback(() => {
    if (currentIndex < 0) return
    const nextIndex = (currentIndex + 1) % filteredImages.length
    setSelectedImage(filteredImages[nextIndex])
  }, [currentIndex, filteredImages])

  const showPrevious = useCallback(() => {
    if (currentIndex < 0) return
    const previousIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length
    setSelectedImage(filteredImages[previousIndex])
  }, [currentIndex, filteredImages])

  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowRight') showNext()
      if (event.key === 'ArrowLeft') showPrevious()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedImage, closeLightbox, showNext, showPrevious])

  return (
    <main className="min-h-screen overflow-hidden bg-ember">
      {/* GALLERY HERO */}
      <section className="relative flex min-h-[430px] items-center">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=85"
          alt="Elegant fine dining experience"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            A Visual Journey
          </p>
          <h1 className="mt-5 font-heading text-6xl text-cream sm:text-7xl">
            The <span className="italic text-gold">Gallery.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
            Explore the details, flavours and atmosphere that make every
            Ember & Oak experience memorable.
          </p>
        </div>
      </section>

      {/* GALLERY CONTENT */}
      <section className="px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Captured Moments"
            title={<>A feast for <span className="italic text-gold">the eyes.</span></>}
            description="From beautifully crafted dishes to the warmth of our dining space, discover the world of Ember & Oak."
          />

          {/* CATEGORY FILTERS */}
          <div className="mt-12 flex flex-wrap gap-3 border-b border-white/10 pb-7">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`px-6 py-3 text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                  activeCategory === category
                    ? 'bg-gold text-ember'
                    : 'border border-white/15 text-muted hover:border-gold hover:text-gold'
                }`}
              >
                {category}
              </button>
            ))}
            <span className="ml-auto self-center text-xs text-muted">
              {filteredImages.length} photographs
            </span>
          </div>

          {/* IMAGE GRID */}
          <motion.div
            layout
            className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((item, index) => (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.035 }}
                  onClick={() => setSelectedImage(item)}
                  aria-label={`View ${item.title}`}
                  className={`group relative block w-full overflow-hidden bg-charcoal text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    index % 5 === 0 ? 'sm:row-span-1 lg:row-span-2' : ''
                  }`}
                >
                  <div className="relative h-[300px] overflow-hidden lg:h-full lg:min-h-[320px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                          {item.category}
                        </p>
                        <h3 className="mt-2 font-heading text-xl text-white">
                          {item.title}
                        </h3>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center border border-white/50 text-white transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ember">
                        <Maximize2 size={16} />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* GALLERY CTA */}
      <section className="border-t border-white/10 bg-[#202020] px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          Your Table Awaits
        </p>
        <h2 className="mx-auto mt-6 max-w-2xl font-heading text-4xl text-cream sm:text-5xl">
          Some moments are better <span className="italic text-gold">experienced.</span>
        </h2>
        <p className="mt-5 text-sm text-muted">
          Make your next dining experience a memorable one.
        </p>
        <a
          href="/reservations"
          className="mt-9 inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-ember transition-colors hover:bg-cream"
        >
          Reserve a Table <ChevronRight size={16} />
        </a>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox()
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:text-gold"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center bg-white/10 text-white transition-colors hover:bg-gold hover:text-ember sm:left-8"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex max-h-full w-full max-w-5xl flex-col items-center"
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[75vh] w-full object-contain"
              />
              <div className="mt-5 text-center">
                <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
                  {selectedImage.category}
                </p>
                <h3 className="mt-2 font-heading text-2xl text-cream">
                  {selectedImage.title}
                </h3>
                <p className="mt-2 text-xs text-muted">
                  {currentIndex + 1} / {filteredImages.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center bg-white/10 text-white transition-colors hover:bg-gold hover:text-ember sm:right-8"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

