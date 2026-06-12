import ScrollReveal from './ScrollReveal'

function SectionHeading({ kicker, title, subtitle, align = 'left', light = false }) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <ScrollReveal>
      <div className={`flex max-w-2xl flex-col gap-4 ${alignClass}`}>
        {kicker && (
          <span
            className={`font-sans text-xs font-semibold uppercase tracking-[0.3em] ${
              light ? 'text-brass-300' : 'text-brass-500'
            }`}
          >
            {kicker}
          </span>
        )}
        <h2
          className={`font-display text-4xl font-light leading-tight tracking-tight md:text-5xl ${
            light ? 'text-stone-50' : 'text-ink-900'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-base leading-relaxed md:text-lg ${light ? 'text-stone-200' : 'text-ink-500'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </ScrollReveal>
  )
}

export default SectionHeading
