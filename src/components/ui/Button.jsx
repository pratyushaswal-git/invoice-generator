// Handwritten button primitive (no UI library). Standardizes the ~12 ad-hoc
// button styles across the app. Renders <a> when `href` is provided, else <button>.

const VARIANTS = {
  primary:
    'bg-brand-600 text-white border border-transparent shadow-sm ' +
    'hover:bg-brand-700 focus-visible:ring-brand-500/40',
  secondary:
    'bg-white text-gray-700 border border-gray-300 ' +
    'hover:bg-gray-50 hover:border-gray-400 focus-visible:ring-brand-500/30',
  ghost:
    'bg-transparent text-gray-600 border border-transparent ' +
    'hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-brand-500/30',
  danger:
    'bg-red-600 text-white border border-transparent shadow-sm ' +
    'hover:bg-red-700 focus-visible:ring-red-500/40',
  'danger-soft':
    'bg-red-50 text-red-600 border border-transparent ' +
    'hover:bg-red-100 focus-visible:ring-red-500/30',
}

const SIZES = {
  sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
  md: 'text-sm px-4 py-2 gap-2 rounded-lg',
  lg: 'text-sm px-5 py-2.5 gap-2 rounded-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  class: extra = '',
  href,
  children,
  ...props
}) {
  const cls =
    'inline-flex items-center justify-center font-semibold transition ' +
    'active:scale-[.98] focus:outline-none focus-visible:ring-2 ' +
    'disabled:opacity-50 disabled:pointer-events-none ' +
    `${VARIANTS[variant]} ${SIZES[size]} ${extra}`

  if (href !== undefined) {
    return (
      <a href={href} class={cls} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button class={cls} {...props}>
      {children}
    </button>
  )
}
