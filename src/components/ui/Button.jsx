const VARIANTS = {
  primary: 'bg-ember-500 text-stone-50 hover:bg-ember-600 border border-ember-500 btn-shine',
  secondary: 'bg-transparent text-pine-800 border border-pine-700 hover:bg-pine-700 hover:text-stone-50 btn-shine',
  light: 'bg-transparent text-stone-50 border border-stone-50/60 hover:bg-stone-50 hover:text-ink-900 btn-shine',
  ghost: 'bg-transparent text-ink-900 border border-transparent hover:text-ember-500 px-0',
}

function Button({ as: Tag = 'button', variant = 'primary', className = '', children, ...rest }) {
  const base =
    'inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] transition-all duration-300 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100'

  return (
    <Tag className={`${base} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Button
