import { useState } from 'react'
import { Clock, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppDialog } from '@/components/ui/dialog'
import { Field } from '@/components/ui/text-field'
import { GRANT_MINUTES } from '@/data/roles'

type Step = 'ask' | 'request' | 'sent'

interface AccessCheckDialogProps {
  /** Label of the locked tab, or null when closed. */
  target: string | null
  onClose: () => void
  /** Demo only: stands in for the IT Admin approving the request. */
  onDemoApprove: () => void
}

/**
 * Shown when someone clicks a tab their role can't use.
 *
 * Follows the Secure-SDLC plan: no shared password. The person asks for a
 * per-person, time-limited grant, IT Admin approves it, and the server
 * (Supabase RLS on access_grants) enforces the expiry. This is the UI only;
 * nothing is sent anywhere yet.
 */
export function AccessCheckDialog({ target, onClose, onDemoApprove }: AccessCheckDialogProps) {
  const [step, setStep] = useState<Step>('ask')
  const [reason, setReason] = useState('')

  const close = () => {
    onClose()
    setStep('ask')
    setReason('')
  }

  const label = target ?? ''

  return (
    <AppDialog
      isOpen={target !== null}
      onOpenChange={(open) => !open && close()}
      eyebrow={`Restricted area · ${label}`}
      title={step === 'sent' ? 'Request sent to IT Admin' : 'Are you authorized to be here?'}
      isDismissable={step !== 'request'}
    >
      {step === 'ask' ? (
        <>
          <p className="text-sm text-ink-soft">
            {label} is not part of your role. You can only open it with permission from your IT Admin, for a limited time.
          </p>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Button variant="outline" className="h-10 px-4" onPress={close} autoFocus>
              No, take me back
            </Button>
            <Button className="h-10 px-4" onPress={() => setStep('request')}>
              Yes
            </Button>
          </div>
        </>
      ) : null}

      {step === 'request' ? (
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (reason.trim()) setStep('sent')
          }}
        >
          <p className="text-sm text-ink-soft">
            Ask your IT Admin for access to {label}. They approve it for you alone, so nobody shares a password.
          </p>
          <Field
            label="Reason for access"
            value={reason}
            onChange={setReason}
            multiline
            isRequired
            autoFocus
            description="Your IT Admin sees this with your name and the time."
          />
          <p className="flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2.5 text-sm text-navy">
            <Clock className="size-4 shrink-0" aria-hidden />
            Access ends automatically after {GRANT_MINUTES / 60} hour. Your IT Admin can see when and why you used it.
          </p>
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <Button variant="outline" className="h-10 px-4" onPress={close}>
              Cancel
            </Button>
            <Button type="submit" className="h-10 px-4" isDisabled={!reason.trim()}>
              Send request
            </Button>
          </div>
        </form>
      ) : null}

      {step === 'sent' ? (
        <>
          <div className="flex gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
              <ShieldCheck className="size-5" aria-hidden />
            </span>
            <p className="text-sm text-ink-soft">
              You'll be told when your IT Admin approves it. {label} then opens for you for {GRANT_MINUTES / 60} hour and locks
              again on its own.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="ghost"
              className="h-10 px-3 text-ink-muted"
              onPress={() => {
                onDemoApprove()
                close()
              }}
            >
              Demo: approve now
            </Button>
            <Button className="h-10 px-4" onPress={close} autoFocus>
              Done
            </Button>
          </div>
        </>
      ) : null}
    </AppDialog>
  )
}
