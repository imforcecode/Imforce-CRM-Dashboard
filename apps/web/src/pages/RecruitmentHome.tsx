import { Plus, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { Leaderboard } from '@/components/Leaderboard'
import { PageHeader, StatTiles } from '@/components/PageHeader'
import { RecordTable } from '@/components/RecordTable'
import { MATCH_COLUMNS, MATCH_ROWS, RECRUITER_AGENDA, RECRUITER_MAIL, RECRUITER_STATS } from '@/data/mock'
import type { PageProps } from '@/pages/types'

export function RecruitmentHome({ user, canEditLeaderboard, go }: PageProps) {
  const first = user.name.split(' ')[0] ?? user.name
  return (
    <>
      <PageHeader
        title={`Good morning, ${first}`}
        subtitle="Monday, 14 December · 2 interviews and 2 calls today"
        actions={
          <>
            <Button variant="outline" className="h-10 bg-white px-4" onPress={() => go('bulk')}>
              <Upload aria-hidden /> Import CVs
            </Button>
            <Button className="h-10 px-4" onPress={() => go('cv')}>
              <Plus aria-hidden /> Add candidate
            </Button>
          </>
        }
      />
      <StatTiles stats={RECRUITER_STATS} />
      <div className="mb-5 grid items-start gap-5 xl:grid-cols-[1.2fr_1fr_1fr]">
        <Card>
          <CardHeader
            title="Today · calendar & calls"
            action={
              <Button variant="link" className="px-0" onPress={() => go('cal')}>
                Open calendar
              </Button>
            }
          />
          <ul className="px-5 pb-4">
            {RECRUITER_AGENDA.map((a) => (
              <li key={a.time} className="flex items-baseline gap-4 border-b border-line-soft py-2.5 text-sm last:border-b-0">
                <span className="w-12 font-semibold text-navy tabular-nums">{a.time}</span>
                <span className="w-16 text-ink-muted">{a.kind}</span>
                <span className="min-w-0 flex-1 text-ink">{a.title}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader
            title="Mail"
            action={
              <Button variant="link" className="px-0" onPress={() => go('mail')}>
                Compose
              </Button>
            }
          />
          <ul className="px-5 pb-4">
            {RECRUITER_MAIL.map((m) => (
              <li key={m.subject} className="border-b border-line-soft py-2.5 text-sm last:border-b-0">
                <div className="font-medium text-ink">{m.from}</div>
                <div className="truncate text-ink-muted">{m.subject}</div>
              </li>
            ))}
          </ul>
        </Card>
        <Leaderboard canEdit={canEditLeaderboard} />
      </div>
      <RecordTable
        title="Top matches for open jobs"
        noun="match"
        columns={MATCH_COLUMNS}
        initialRows={MATCH_ROWS}
        actions={
          <Button variant="outline" className="h-10 bg-white px-4" onPress={() => go('match')}>
            Go to Matching
          </Button>
        }
      />
    </>
  )
}
