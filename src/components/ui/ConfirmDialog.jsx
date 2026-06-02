import { useEffect } from 'preact/hooks'
import { createPortal } from 'preact/compat'
import Button from './Button.jsx'

// Styled replacement for window.confirm(). Portaled to <body> so it is never
// clipped by the editor's overflow scroll containers. Closes on Escape,
// backdrop click, or Cancel.
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger', // confirm button variant: 'danger' | 'primary'
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onCancel])

  if (!open) return null

  return createPortal(
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        class="absolute inset-0 bg-gray-900/50 animate-fade-in"
        onClick={onCancel}
      />
      {/* Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        class="relative w-full max-w-sm bg-white rounded-xl2 shadow-popover border border-gray-200 p-6 animate-scale-in"
      >
        <h3 class="text-base font-semibold text-gray-900">{title}</h3>
        {message && (
          <p class="text-sm text-gray-500 mt-1.5 leading-relaxed">{message}</p>
        )}
        <div class="flex items-center justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={onCancel}>{cancelLabel}</Button>
          <Button variant={tone} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
