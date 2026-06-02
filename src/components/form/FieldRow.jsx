import { EyeIcon, EyeOffIcon } from '../ui/icons.jsx'
import { inputClass, labelClass } from '../ui/ui.js'

export default function FieldRow({ label, field, onChange, onToggle, placeholder, type = 'text', multiline = false }) {
  const muted = !field.visible

  return (
    <div class={`flex items-start gap-2 py-2 transition-opacity ${muted ? 'opacity-40' : ''}`}>
      <div class="flex-1 min-w-0">
        <label class={labelClass}>{label}</label>
        {multiline ? (
          <textarea
            value={field.value || ''}
            onInput={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={3}
            disabled={muted}
            class={inputClass + ' resize-none'}
          />
        ) : (
          <input
            type={type}
            value={field.value || ''}
            onInput={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={muted}
            class={inputClass}
          />
        )}
      </div>
      <button
        onClick={onToggle}
        title={field.visible ? 'Hide from invoice' : 'Show on invoice'}
        class="mt-6 p-1.5 rounded-md text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-colors flex-shrink-0"
      >
        {field.visible ? <EyeIcon /> : <EyeOffIcon />}
      </button>
    </div>
  )
}
