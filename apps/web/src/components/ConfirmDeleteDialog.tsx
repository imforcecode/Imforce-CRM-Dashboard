import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppDialog } from '@/components/ui/dialog'

interface ConfirmDeleteDialogProps {
  /** The name of the thing being deleted, or null when the dialog is closed. */
  name: string | null
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDeleteDialog({ name, onCancel, onConfirm }: ConfirmDeleteDialogProps) {
  return (
    <AppDialog
      isOpen={name !== null}
      onOpenChange={(open) => !open && onCancel()}
      role="alertdialog"
      title={`Are you sure you want to delete ${name ?? ''}?`}
    >
      <div className="flex gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fbe4e1] text-destructive">
          <Trash2 className="size-5" aria-hidden />
        </span>
        <p className="text-sm text-ink-soft">
          It will be removed for everyone and kept in the recycle bin for 30 days. Only a super-manager can restore it.
        </p>
      </div>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <Button variant="outline" className="h-10 px-4" onPress={onCancel} autoFocus>
          No, keep it
        </Button>
        <Button className="h-10 bg-destructive px-4 text-white hover:bg-destructive/90" onPress={onConfirm}>
          Yes, delete
        </Button>
      </div>
    </AppDialog>
  )
}
