// Brand spinner. `fullscreen` centers it over the viewport (route guard / page
// loads); otherwise it's inline.
export function Spinner({ size = 20, class: extra = '' }) {
  return (
    <svg
      class={`animate-spin text-brand-600 ${extra}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" stroke-opacity="0.2" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
  )
}

export default function Loader({ label, fullscreen = false }) {
  const inner = (
    <div class="flex flex-col items-center gap-3">
      <Spinner size={26} />
      {label && <p class="text-sm text-gray-500">{label}</p>}
    </div>
  )
  if (fullscreen) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-gray-50">{inner}</div>
    )
  }
  return <div class="flex items-center justify-center py-20">{inner}</div>
}
