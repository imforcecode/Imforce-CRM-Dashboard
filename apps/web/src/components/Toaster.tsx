import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { ToastContext, type ToastOptions } from '@/state/toast-context'

export function Toaster({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(ToastOptions & { key: number }) | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const show = useCallback((next: ToastOptions) => {
    window.clearTimeout(timer.current)
    setToast({ ...next, key: Date.now() })
    timer.current = window.setTimeout(() => setToast(null), 6000)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        {toast ? (
          <div
            key={toast.key}
            className="pointer-events-auto flex items-center gap-4 rounded-xl bg-navy px-4 py-3 text-sm text-white shadow-lg"
          >
            <span>{toast.message}</span>
            {toast.onUndo ? (
              <Button
                variant="link"
                className="h-auto p-0 font-semibold text-white"
                onPress={() => {
                  toast.onUndo?.()
                  setToast(null)
                }}
              >
                Undo
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  )
}
