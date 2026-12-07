import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from '../common/Button'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ember/95 backdrop-blur-lg">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
        <Link to="/" onClick={closeMenu} className="group flex flex-col">
          <span className="font-heading text-2xl tracking-wide text-cream">
            EMBER <span className="text-gold">&</span> OAK
          </span>
          <span className="text-[9px] uppercase tracking-[0.35em] text-muted">
            Fine Dining Experience
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-xs uppercase tracking-[0.16em] transition-colors duration-300 hover:text-gold ${
                  isActive ? 'font-semibold text-gold' : 'text-cream/70'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <Button to="/reservations">Book a Table</Button>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="text-cream transition-colors hover:text-gold lg:hidden"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ember px-6 py-7 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-l-2 py-3 pl-4 text-sm uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'border-gold bg-gold/10 font-semibold text-gold'
                      : 'border-transparent text-cream/70 hover:border-gold/50 hover:text-gold'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <Button to="/reservations" onClick={closeMenu} block>
                Book a Table
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
