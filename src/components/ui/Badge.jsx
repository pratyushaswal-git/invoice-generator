// Status pill with a leading dot.

const TONES = {
  success: { wrap: 'bg-green-50 text-green-700 ring-green-600/20', dot: 'bg-green-500' },
  warning: { wrap: 'bg-amber-50 text-amber-700 ring-amber-600/20', dot: 'bg-amber-500' },
  neutral: { wrap: 'bg-gray-100 text-gray-600 ring-gray-500/20', dot: 'bg-gray-400' },
  brand:   { wrap: 'bg-brand-50 text-brand-700 ring-brand-600/20', dot: 'bg-brand-500' },
}

export default function Badge({ tone = 'neutral', dot = true, class: extra = '', children }) {
  const t = TONES[tone] || TONES.neutral
  return (
    <span
      class={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${t.wrap} ${extra}`}
    >
      {dot && <span class={`w-1.5 h-1.5 rounded-full ${t.dot}`} />}
      {children}
    </span>
  )
}
