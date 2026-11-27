// src/components/ui/ConfirmDialog.tsx

import { AlertCircle } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Button } from './index'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  isDangerous?: boolean
  isLoading?: boolean
  onConfirm: () => void | Promise<void>
  onCancel: () => void
}

const ConfirmDialog = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  const dialogRef = useRef<HTMLDivElement>(null)
  const cancelButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    cancelButtonRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        lastElement.focus()
        event.preventDefault()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        firstElement.focus()
        event.preventDefault()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onCancel])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="modal-overlay z-40"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Dialog: fills the screen width minus 1rem on each side on phones, capped at max-w-md.
          max-h with overflow keeps it reachable on short screens. */}
      <div
        ref={dialogRef}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[calc(100vw-2rem)] max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto modal-panel"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
      >
        {/* Content */}
        <div className="p-5 sm:p-6">
          {/* Icon */}
          <div
            className={`dialog-icon ${
              isDangerous ? 'dialog-icon-danger' : 'dialog-icon-warning'
            }`}
          >
            <AlertCircle
              className={isDangerous ? 'dialog-icon-text' : 'dialog-icon-text-warning'}
              aria-hidden="true"
            />
          </div>

          {/* Title */}
          <h3 id="confirm-dialog-title" className="modal-title mb-2 wrap-break-words">
            {title}
          </h3>

          {/* Message */}
          <p id="confirm-dialog-message" className="text-sm text-tertiary mb-6 wrap-break-words">
            {message}
          </p>
        </div>

        {/* Footer: stacked full-width buttons on phones, side by side from sm: up */}
        <div className="dialog-footer flex-col sm:flex-row">
          <Button
            ref={cancelButtonRef}
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
            className="w-full sm:flex-1 whitespace-nowrap"
          >
            {cancelText}
          </Button>
          <Button
            type="button"
            variant={isDangerous ? 'danger' : 'primary'}
            onClick={onConfirm}
            disabled={isLoading}
            className="w-full sm:flex-1 whitespace-nowrap"
          >
            {isLoading ? 'Processing...' : confirmText}
          </Button>
        </div>
      </div>
    </>
  )
}

export default ConfirmDialog