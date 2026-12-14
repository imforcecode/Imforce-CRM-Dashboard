import { createContext, useContext } from 'react'

export interface ToastOptions {
  message: string
  onUndo?: () => void
}

export const ToastContext = createContext<((toast: ToastOptions) => void) | null>(null)

export function useToast(): (toast: ToastOptions) => void {
  const show = useContext(ToastContext)
  if (!show) throw new Error('useToast must be used inside <Toaster>')
  return show
}
