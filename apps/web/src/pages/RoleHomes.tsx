import { Download, Plus, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'
import { Leaderboard } from '@/components/Leaderboard'
import { PageHeader, StatTiles } from '@/components/PageHeader'
import { RecordTable } from '@/components/RecordTable'
import {
  APPROVALS,
  HR_STATS,
  LEAD_COLUMNS,
  LEAD_ROWS,
  LEAVE_COLUMNS,
  LEAVE_ROWS,
  MANAGER_STATS,
  SALES_STATS,
  SUPER_STATS,
  TEAM_COLUMNS,
  TEAM_ROWS,
  USER_COLUMNS,
  USER_ROWS,
} from '@/data/mock'
import type { PageProps } from '@/pages/types'

const firstName = (name: string) => name.split(' ')[0] ?? name

export function SalesHome({ user, canEditLeaderboard, go }: PageProps) {
  return (
    <>
      <PageHeader
        title={`Good morning, ${firstName(user.name)}`}
        subtitle="Sales overview · December to date"
        actions={
          <Button className="h-10 px-4" onPress={() => go('leads')}>
            <Plus aria-hidden /> Add lead
          </Button>
        }
      />
      <StatTiles stats={SALES_STATS} />
      <div className="grid items-start gap-5 xl:grid-cols-[2fr_1fr]">
        <RecordTable title="Open leads" noun="lead" columns={LEAD_COLUMNS} initialRows={LEAD_ROWS} />
        <Leaderboard canEdit={canEditLeaderboard} />
      </div>
    </>
  )
}

export function HRHome({ user }: PageProps) {
  return (
    <>
      <PageHeader title={`Good morning, ${firstName(user.name)}`} subtitle="People overview · December to date" />
      <StatTiles stats={HR_STATS} />
      <RecordTable title="Leave requests" noun="leave request" columns={LEAVE_COLUMNS} initialRows={LEAVE_ROWS} />
    </>
  )
}

export function ManagerHome({ user, canEditLeaderboard, go }: PageProps) {
  return (
    <>
      <PageHeader
        title={`Good morning, ${firstName(user.name)}`}
        subtitle="Team overview · December to date"
        actions={
          <>
            <Button variant="outline" className="h-10 bg-white px-4" onPress={() => go('rep')}>
              <Download aria-hidden /> Export report
            </Button>
            <Button className="h-10 px-4" onPress={() => go('appr')}>
              Review approvals
            </Button>
          </>
        }
      />
      <StatTiles stats={MANAGER_STATS} />
      <div className="grid items-start gap-5 xl:grid-cols-[2fr_1fr]">
        <RecordTable title="Team performance" noun="team member" columns={TEAM_COLUMNS} initialRows={TEAM_ROWS} />
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader
              title="Waiting for your approval"
              action={
                <Button variant="link" className="px-0" onPress={() => go('appr')}>
                  All approvals
                </Button>
              }
            />
            <ul className="px-5 pb-4">
              {APPROVALS.map((a) => (
                <li key={a.title} className="flex items-start justify-between gap-3 border-b border-line-soft py-3 last:border-b-0">
                  <span className="min-w-0 text-sm">
                    <span className="block font-medium text-ink">{a.title}</span>
                    <span className="block text-ink-muted">{a.detail}</span>
                  </span>
                  <StatusBadge text={a.kind} tone="plain" />
                </li>
              ))}
            </ul>
          </Card>
          <Leaderboard canEdit={canEditLeaderboard} />
        </div>
      </div>
    </>
  )
}

export function SuperManagerHome({ user, canEditLeaderboard, go }: PageProps) {
  return (
    <>
      <PageHeader
        title={`Good morning, ${firstName(user.name)}`}
        subtitle="Company overview · every team"
        actions={
          <Button variant="outline" className="h-10 bg-white px-4" onPress={() => go('users')}>
            <Users aria-hidden /> View users
          </Button>
        }
      />
      <StatTiles stats={SUPER_STATS} />
      <div className="grid items-start gap-5 xl:grid-cols-[2fr_1fr]">
        <RecordTable
          title="Users"
          subtitle="Roles are set by IT Admin on the server."
          noun="user"
          columns={USER_COLUMNS}
          initialRows={USER_ROWS}
          readOnly
        />
        <Leaderboard canEdit={canEditLeaderboard} />
      </div>
    </>
  )
}
