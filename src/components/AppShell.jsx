import { useInvoice } from '../context/InvoiceContext.jsx'

export default function AppShell({ onChangeTemplate }) {
  const { invoice } = useInvoice()

  return (
    <div class="min-h-screen bg-gray-100 flex flex-col">
      {/* Mobile action bar — top */}
      <div class="md:hidden sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between gap-3">
        <span class="text-sm font-semibold text-gray-800">Invoice Generator</span>
        <div class="flex items-center gap-2">
          <button
            onClick={onChangeTemplate}
            class="text-xs text-gray-500 underline underline-offset-2"
          >
            Change design
          </button>
          <button
            onClick={() => window.print()}
            class="px-3 py-1.5 text-xs font-semibold bg-gray-900 text-white rounded-lg"
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div class="flex-1 md:grid md:grid-cols-[420px_1fr]">

        {/* Left — form panel (scrollable) */}
        <div class="bg-white border-r border-gray-200 overflow-y-auto md:h-screen md:sticky md:top-0">
          <div class="px-5 py-6">
            <div class="text-xs text-gray-400 uppercase tracking-widest mb-6 font-medium">
              Invoice details
            </div>
            {/* FormPanel will go here */}
            <div class="text-sm text-gray-400">Form coming soon…</div>
          </div>
        </div>

        {/* Right — preview panel */}
        <div class="bg-gray-100 flex flex-col">
          {/* Desktop action bar — sticky at top of preview */}
          <div class="hidden md:flex sticky top-0 z-20 bg-white border-b border-gray-200 px-6 py-3 items-center justify-between gap-4">
            <button
              onClick={onChangeTemplate}
              class="text-xs text-gray-500 hover:text-gray-800 underline underline-offset-2 transition-colors"
            >
              Change design
            </button>
            <div class="flex items-center gap-3">
              <button
                onClick={() => window.print()}
                class="px-4 py-2 text-sm font-semibold bg-gray-900 text-white rounded-lg hover:bg-black transition-colors"
              >
                Download PDF
              </button>
              <button
                onClick={() => window.print()}
                class="px-4 py-2 text-sm font-semibold border border-gray-300 text-gray-700 rounded-lg hover:border-gray-500 transition-colors"
              >
                Print
              </button>
            </div>
          </div>

          {/* Invoice preview */}
          <div class="flex-1 p-6 flex justify-center">
            <div class="w-full max-w-[794px]">
              {/* On mobile, scale down the preview */}
              <div class="origin-top-left md:scale-100"
                   style="transform-origin: top left;">
                <div id="invoice-print-target"
                     class="bg-white shadow-sm min-h-[1123px] w-full">
                  {/* Template will be rendered here */}
                  <div class="p-8 text-sm text-gray-400">
                    Preview will appear here once a template is loaded…
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Mobile: bottom print button */}
      <div class="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <button
          onClick={() => window.print()}
          class="w-full py-3 text-sm font-semibold bg-gray-900 text-white rounded-xl"
        >
          Download PDF
        </button>
        <p class="text-center text-xs text-gray-400 mt-1">Select "Save as PDF" in the print dialog</p>
      </div>
    </div>
  )
}
