import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'
import { PageHeader } from '@/components/PageHeader'
import { ROLE_ACCESS, ROLE_LABELS, type DemoUser } from '@/data/roles'

export function AccountPage({ user }: { user: DemoUser }) {
  return (
    <>
      <PageHeader title="Account" subtitle="Your profile, sign-in and security." />
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader title="Profile" />
          <div className="flex items-center gap-4 px-5 pb-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-navy text-lg font-semibold text-white">
              {user.initials}
            </span>
            <div className="min-w-0">
              <div className="text-base font-semibold text-ink">{user.name}</div>
              <div className="text-sm text-ink-muted">{user.title}</div>
            </div>
          </div>
          <dl className="grid grid-cols-[9rem_1fr] gap-y-3 border-t border-line-soft px-5 py-4 text-sm">
            <dt className="text-ink-muted">Workspaces</dt>
            <dd className="text-ink-soft">{ROLE_ACCESS[user.role].map((id) => ROLE_LABELS[id]).join(', ')}</dd>
            <dt className="text-ink-muted">Role</dt>
            <dd className="text-ink-soft">Set by your IT Admin</dd>
          </dl>
        </Card>
        <Card>
          <CardHeader title="Security" />
          <dl className="grid grid-cols-[9rem_1fr] gap-y-3 px-5 pb-5 text-sm">
            <dt className="text-ink-muted">Two-step sign-in</dt>
            <dd>
              <StatusBadge text="Required for staff" tone="info" />
            </dd>
            <dt className="text-ink-muted">Access changes</dt>
            <dd className="text-ink-soft">Ask your IT Admin.</dd>
          </dl>
          <div className="flex items-center gap-3 border-t border-line-soft px-5 py-4">
            <Button variant="outline" className="h-10 px-4" isDisabled>
              <LogOut aria-hidden /> Sign out
            </Button>
            <span className="text-xs text-ink-muted">Sign-in isn't connected yet.</span>
          </div>
        </Card>
      </div>
    </>
  )
}
