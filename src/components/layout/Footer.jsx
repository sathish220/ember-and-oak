import { Link } from 'react-router-dom'
import { Camera, Users, ArrowUpRight } from 'lucide-react'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/about' },
  { label: 'Our Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111111] px-6 pb-8 pt-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-block">
            <span className="font-heading text-3xl tracking-wide text-cream">
              EMBER <span className="text-gold">&</span> OAK
            </span>
            <span className="mt-2 block text-[9px] uppercase tracking-[0.35em] text-muted">
              An Art of Dining
            </span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-7 text-muted">
            A celebration of thoughtful cuisine, warm hospitality and
            meaningful moments around the table.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-muted transition-colors hover:border-gold hover:text-gold"
            >
              <Camera size={17} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-muted transition-colors hover:border-gold hover:text-gold"
            >
              <Users size={17} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-gold">
            Explore
          </h3>
          <ul className="mt-6 space-y-4">
            {exploreLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-gold">
            Visit Us
          </h3>
          <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
            <p>Chennai, Tamil Nadu, India</p>
            <a href="tel:+919876543210" className="block transition-colors hover:text-gold">
              +91 98765 43210
            </a>
            <a href="mailto:hello@emberandoak.com" className="block transition-colors hover:text-gold">
              hello@emberandoak.com
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-gold">
            Opening Hours
          </h3>
          <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
            <p>Monday - Friday<br />12:00 PM - 10:00 PM</p>
            <p>Saturday - Sunday<br />12:00 PM - 11:00 PM</p>
          </div>
          <Link
            to="/reservations"
            className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold transition-colors hover:text-cream"
          >
            Book a Table <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} Ember & Oak. All rights reserved.</p>
        <p>Designed with passion for the art of dining.</p>
      </div>
    </footer>
  )
}


