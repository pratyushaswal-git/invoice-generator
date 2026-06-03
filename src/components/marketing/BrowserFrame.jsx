// Wraps a screenshot (or any children) in a browser-window chrome — traffic
// lights + a faux address bar — for premium product framing.
export default function BrowserFrame({ url = 'invoice-generator.app', src, alt = '', class: extra = '', imgClass = '' }) {
  return (
    <div class={`rounded-xl2 border border-gray-200/80 bg-white shadow-card-hover overflow-hidden ${extra}`}>
      {/* Title bar */}
      <div class="flex items-center gap-2 px-3.5 py-2.5 border-b border-gray-100 bg-gray-50/70">
        <span class="flex gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span class="w-2.5 h-2.5 rounded-full bg-green-400/80" />
        </span>
        <div class="flex-1 flex justify-center">
          <span class="inline-flex items-center gap-1.5 max-w-full truncate rounded-md bg-white border border-gray-200 px-3 py-1 text-[11px] text-gray-400">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {url}
          </span>
        </div>
        <span class="w-10" />
      </div>
      {/* Content */}
      {src
        ? <img src={src} alt={alt} loading="lazy" class={`block w-full ${imgClass}`} />
        : null}
    </div>
  )
}
