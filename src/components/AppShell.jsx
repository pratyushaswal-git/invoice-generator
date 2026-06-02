import FormPanel from './form/FormPanel.jsx'
import TemplateWrapper from '../templates/TemplateWrapper.jsx'
import ActionBar from './ActionBar.jsx'

export default function AppShell({ onSave, savedFeedback = false }) {
  return (
    <div class="min-h-screen bg-gray-100 flex flex-col">

      {/* Mobile top bar */}
      <div class="md:hidden sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <span class="text-sm font-semibold text-gray-900">Invoice Generator</span>
      </div>

      {/* Two-column layout */}
      <div class="flex-1 md:grid md:grid-cols-[420px_1fr]">

        {/* Left — form panel (scrollable). overflow-x-clip (NOT hidden) so the scroll container stays single-axis */}
        <div class="bg-white border-r border-gray-200 overflow-y-auto overflow-x-clip md:h-[calc(100vh-3.5rem)] md:sticky md:top-14 min-w-0">
          <div class="px-5 py-6">
            <FormPanel />
          </div>
        </div>

        {/* Right — preview panel. overflow-x-clip (NOT hidden) so action-bar sticky stays relative to viewport */}
        <div class="bg-gray-100 flex flex-col min-w-0 overflow-x-clip">
          {/* Desktop action bar — sticky at top of preview (below NavHeader) */}
          <div class="hidden md:flex sticky top-14 z-20 bg-white border-b border-gray-200 shadow-card px-6 py-3 items-center gap-4">
            <ActionBar onSave={onSave} savedFeedback={savedFeedback} />
          </div>

          {/* Invoice preview */}
          <div class="flex-1 p-6 flex justify-center pb-20 md:pb-6">
            <div class="w-full max-w-[794px]">
              <div class="shadow-card-hover rounded-sm overflow-hidden">
                <TemplateWrapper />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Mobile bottom bar — fixed */}
      <div class="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-20">
        <ActionBar pickerUp onSave={onSave} savedFeedback={savedFeedback} />
        <p class="text-center text-xs text-gray-400 mt-1">Select "Save as PDF" in the print dialog</p>
      </div>

    </div>
  )
}
