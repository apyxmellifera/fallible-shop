import { useState, useCallback } from 'react'

interface ConfirmationOptions {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  isDangerous?: boolean
}

export const useConfirmation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [options, setOptions] = useState<ConfirmationOptions | null>(null)
  const [onConfirmCallback, setOnConfirmCallback] = useState<(() => void) | null>(null)

  const confirm = useCallback(
    (opts: ConfirmationOptions, onConfirm: () => void) => {
      setOptions(opts)
      setOnConfirmCallback(() => onConfirm)
      setIsOpen(true)
    },
    []
  )

  const handleConfirm = useCallback(() => {
    onConfirmCallback?.()
    setIsOpen(false)
  }, [onConfirmCallback])

  const handleCancel = useCallback(() => {
    setIsOpen(false)
  }, [])

  return {
    isOpen,
    options,
    confirm,
    handleConfirm,
    handleCancel,
  }
}