import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'
import { ChipGroup } from '@/components/ui/chip-group'
import { PageHeader } from '@/components/PageHeader'
import { DEMO_USERS, ROLE_ACCESS, WORKSPACES, type DemoUser, type RoleId } from '@/data/roles'

interface AccountPageProps {
  user: DemoUser
  onPreviewRole: (role: RoleId) => void
}

const labelOf = (id: RoleId) => WORKSPACES.find((w) => w.id === id)?.label ?? id

export function AccountPage({ user, onPreviewRole }: AccountPageProps) {
  const options = WORKSPACES.map((w) => w.label)
  return (
    <>
      <PageHeader title="Account" subtitle="Your profile, sign-in and security." />
      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader title="Profile" />
          <div className="flex items-center gap-4 px-5 pb-5">
            <span className="grid size-14 place-items-center rounded-full bg-navy text-lg font-semibold text-white">{user.initials}</span>
            <div>
              <div className="text-lg font-semibold text-ink">{user.name}</div>
              <div className="text-sm text-ink-muted">{user.title}</div>
              <div className="mt-1 text-sm text-ink-soft">Can open: {ROLE_ACCESS[user.role].map(labelOf).join(', ')}</div>
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader title="Security" />
          <dl className="grid grid-cols-[10rem_1fr] gap-y-3 px-5 pb-5 text-sm">
            <dt className="text-ink-muted">Two-step sign-in</dt>
            <dd>
              <StatusBadge text="Required for staff" tone="info" />
            </dd>
            <dt className="text-ink-muted">Temporary access</dt>
            <dd className="text-ink-soft">Granted per person by IT Admin, and ends on its own.</dd>
          </dl>
          <div className="border-t border-line-soft px-5 py-4">
            <Button variant="outline" className="h-10 px-4" isDisabled>
              <LogOut aria-hidden /> Sign out
            </Button>
            <span className="ml-3 text-xs text-ink-muted">Sign-in isn't connected yet.</span>
          </div>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader
            title="Preview as another role"
            subtitle="Demo only, while there is no sign-in. Switching role shows which tabs that role can open."
          />
          <div className="px-5 pb-5">
            <ChipGroup
              label="Role"
              options={options}
              value={labelOf(user.role)}
              onChange={(label) => {
                const ws = WORKSPACES.find((w) => w.label === label)
                if (ws) onPreviewRole(ws.id)
              }}
            />
            <p className="mt-3 text-xs text-ink-muted">
              Sample people: {Object.values(DEMO_USERS).map((u) => `${u.name} (${u.title})`).join(' · ')}
            </p>
          </div>
        </Card>
      </div>
    </>
  )
}
