export default function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`${centered ? 'text-center mx-auto' : 'text-left'} max-w-2xl mb-12`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
