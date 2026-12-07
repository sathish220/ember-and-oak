import { Link } from 'react-router-dom'

export default function Button({ children, to, variant = 'primary', className = '', ...props }) {
  const styles = variant === 'outline'
    ? 'border border-gold text-gold hover:bg-gold hover:text-ember'
    : 'bg-gold text-ember hover:bg-cream'

  const classes = `inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${styles} ${className}`

  return to ? (
    <Link to={to} className={classes} {...props}>{children}</Link>
  ) : (
    <button className={classes} {...props}>{children}</button>
  )
}
