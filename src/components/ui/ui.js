// Shared Tailwind class-string constants for raw-markup elements
// (inputs/labels/headings that don't warrant a full component wrapper).
// Keeping these in one place guarantees every field is pixel-identical
// and picks up the brand focus ring consistently.

export const inputClass =
  'w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 text-gray-900 ' +
  'placeholder:text-gray-300 transition-shadow ' +
  'focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/25 ' +
  'disabled:bg-gray-50 disabled:text-gray-400'

// Tighter variant for dense grids (tax rows, line items)
export const inputClassSm =
  'w-full text-sm bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-gray-900 ' +
  'placeholder:text-gray-300 transition-shadow ' +
  'focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/25'

export const labelClass = 'block text-xs font-medium text-gray-500 mb-1'

export const sectionHeadingClass =
  'text-[11px] font-semibold uppercase tracking-widest text-gray-400'
