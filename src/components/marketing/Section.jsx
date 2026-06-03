// Small marketing layout primitives for consistent rhythm across the landing page.

export function Eyebrow({ children, class: extra = '' }) {
  return (
    <span class={`inline-block text-xs font-semibold uppercase tracking-widest text-brand-600 ${extra}`}>
      {children}
    </span>
  )
}

export function SectionHeading({ children, class: extra = '' }) {
  return (
    <h2 class={`text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 ${extra}`}>
      {children}
    </h2>
  )
}

export function SectionSub({ children, class: extra = '' }) {
  return (
    <p class={`text-base sm:text-lg text-gray-500 leading-relaxed ${extra}`}>
      {children}
    </p>
  )
}

// Section wrapper with consistent vertical padding + optional id for anchor nav.
export default function Section({ id, class: extra = '', children }) {
  return (
    <section id={id} class={`py-16 sm:py-24 ${extra}`}>
      <div class="max-w-6xl mx-auto px-5">{children}</div>
    </section>
  )
}
