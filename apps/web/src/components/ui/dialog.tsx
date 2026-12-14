import type { ReactNode } from 'react'
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components'
import { cn } from '@/lib/utils'

interface AppDialogProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  title: string
  eyebrow?: string
  /** Use "alertdialog" for confirmations that interrupt the person. */
  role?: 'dialog' | 'alertdialog'
  isDismissable?: boolean
  className?: string
  children: ReactNode
}

export function AppDialog({
  isOpen,
  onOpenChange,
  title,
  eyebrow,
  role = 'dialog',
  isDismissable = true,
  className,
  children,
}: AppDialogProps) {
  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable && role === 'dialog'}
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/40 p-4"
    >
      <Modal
        className={cn(
          'w-full max-w-lg rounded-2xl border border-line bg-white shadow-xl outline-none',
          className,
        )}
      >
        <Dialog role={role} className="p-6 outline-none">
          {eyebrow ? (
            <p className="mb-1 text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">{eyebrow}</p>
          ) : null}
          <Heading slot="title" className="text-xl font-semibold text-ink">
            {title}
          </Heading>
          <div className="mt-3">{children}</div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  )
}
