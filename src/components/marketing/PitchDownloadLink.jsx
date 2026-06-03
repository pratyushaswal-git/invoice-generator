import { DownloadIcon } from '../ui/icons.jsx'

export const PITCH_PDF_HREF = '/pitch/invoice-generator-pitch.pdf'
export const PITCH_PDF_FILENAME = 'invoice-generator-pitch.pdf'

/**
 * Reusable download link for the pitch deck PDF.
 *  variant="header" — pill-style ghost button for the marketing header
 *  variant="footer" — plain text link for footer / dense contexts
 *  variant="mobile" — full-width row for the mobile-menu drawer
 */
export default function PitchDownloadLink({ variant = 'header', class: extra = '' }) {
  if (variant === 'footer') {
    return (
      <a
        href={PITCH_PDF_HREF}
        download={PITCH_PDF_FILENAME}
        class={`inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 ${extra}`}
      >
        Pitch deck
        <DownloadIcon size={13} />
      </a>
    )
  }
  if (variant === 'mobile') {
    return (
      <a
        href={PITCH_PDF_HREF}
        download={PITCH_PDF_FILENAME}
        class={`inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg ${extra}`}
      >
        <DownloadIcon size={14} />
        Pitch deck
      </a>
    )
  }
  // header
  return (
    <a
      href={PITCH_PDF_HREF}
      download={PITCH_PDF_FILENAME}
      class={`hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-gray-200 bg-white/70 text-sm font-medium text-gray-700 hover:bg-white hover:border-gray-300 hover:text-gray-900 transition-colors ${extra}`}
    >
      <DownloadIcon size={14} />
      Pitch deck
    </a>
  )
}
