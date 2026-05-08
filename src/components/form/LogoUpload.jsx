import { useRef } from 'preact/hooks'
import { useInvoice } from '../../context/InvoiceContext.jsx'

export default function LogoUpload() {
  const { invoice, setField, toggleVisible } = useInvoice()
  const logo = invoice.business.logo
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setField('business', 'logo', ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleRemove = () => {
    setField('business', 'logo', null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div class="py-2 mb-1">
      <label class="block text-xs text-gray-500 mb-2">Logo</label>

      {logo.value ? (
        <div class="flex items-center gap-3">
          <img
            src={logo.value}
            alt="Logo preview"
            class="h-12 w-auto max-w-[120px] object-contain rounded border border-gray-200 p-1"
          />
          <div class="flex flex-col gap-1">
            <button
              onClick={handleRemove}
              class="text-xs text-red-500 hover:text-red-700 transition-colors"
            >
              Remove
            </button>
            <button
              onClick={() => toggleVisible('business', 'logo')}
              class="text-xs text-gray-500 hover:text-gray-700 transition-colors"
            >
              {logo.visible ? 'Hide from invoice' : 'Show on invoice'}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <button
            onClick={() => inputRef.current?.click()}
            class="flex items-center gap-2 px-3 py-2 text-sm border border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-700 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/>
            </svg>
            Upload logo
          </button>
          <p class="text-xs text-gray-400 mt-1">Recommended: under 500KB</p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        class="hidden"
      />
    </div>
  )
}
