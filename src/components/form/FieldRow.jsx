export default function FieldRow({ label, field, onChange, onToggle, placeholder, type = 'text', multiline = false }) {
  const muted = !field.visible

  return (
    <div class={`flex items-start gap-2 py-2 ${muted ? 'opacity-40' : ''}`}>
      <div class="flex-1 min-w-0">
        <label class="block text-xs text-gray-500 mb-1">{label}</label>
        {multiline ? (
          <textarea
            value={field.value || ''}
            onInput={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={3}
            disabled={muted}
            class="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300 disabled:bg-gray-50"
          />
        ) : (
          <input
            type={type}
            value={field.value || ''}
            onInput={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={muted}
            class="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300 disabled:bg-gray-50"
          />
        )}
      </div>
      <button
        onClick={onToggle}
        title={field.visible ? 'Hide from invoice' : 'Show on invoice'}
        class="mt-6 p-1.5 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors flex-shrink-0"
      >
        {field.visible ? <EyeIcon /> : <EyeOffIcon />}
      </button>
    </div>
  )
}

function EyeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  )
}
