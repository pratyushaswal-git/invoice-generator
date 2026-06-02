import { useRef } from 'preact/hooks'
import { useInvoice } from '../../context/InvoiceContext.jsx'
import { ImageIcon } from '../ui/icons.jsx'
import { labelClass } from '../ui/ui.js'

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
      <label class={labelClass}>Logo</label>

      {logo.value ? (
        <div class="flex items-center gap-4">
          <img
            src={logo.value}
            alt="Logo preview"
            class="h-14 w-auto max-w-[130px] object-contain rounded-lg border border-gray-200 p-1.5 bg-white"
          />
          <div class="flex flex-col gap-1.5">
            <button
              onClick={handleRemove}
              class="text-xs font-medium text-red-500 hover:text-red-700 transition-colors text-left"
            >
              Remove
            </button>
            <button
              onClick={() => toggleVisible('business', 'logo')}
              class="text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors text-left"
            >
              {logo.visible ? 'Hide from invoice' : 'Show on invoice'}
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          class="group flex flex-col items-center justify-center gap-1.5 w-full py-5 text-sm border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-brand-300 hover:text-brand-500 hover:bg-brand-50/40 transition-colors"
        >
          <ImageIcon size={20} />
          <span class="font-medium">Upload logo</span>
          <span class="text-xs text-gray-400">Recommended: under 500KB</span>
        </button>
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
