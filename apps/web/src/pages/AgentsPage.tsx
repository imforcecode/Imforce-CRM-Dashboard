import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'
import { ChipGroup } from '@/components/ui/chip-group'
import { PageHeader } from '@/components/PageHeader'
import { AGENTS } from '@/data/mock'
import { useToast } from '@/state/toast-context'

export function AgentsPage() {
  const toast = useToast()
  const [picks, setPicks] = useState<Record<string, string>>(() =>
    Object.fromEntries(AGENTS.map((a) => [a.id, a.chosen ?? a.names[0] ?? ''])),
  )

  return (
    <>
      <PageHeader
        title="AI agents"
        subtitle="Seven assistants that work across Talent One. Agents suggest; people act. Pick one name for each agent."
        actions={
          <Button className="h-10 px-4" onPress={() => toast({ message: 'Names saved on this screen only, for now.' })}>
            Save names
          </Button>
        }
      />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-5">
        {AGENTS.map((a) => (
          <Card key={a.id} className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">{a.job}</p>
                <h2 className="mt-0.5 text-xl font-semibold text-ink">{picks[a.id]}</h2>
              </div>
              <StatusBadge text={a.chosen ? 'Chosen' : 'Proposed'} tone={a.chosen ? 'good' : 'warn'} />
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm text-ink-soft">
              {a.does.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="text-xs text-ink-muted">Works in: {a.where}</p>
            {a.chosen ? null : (
              <ChipGroup
                label="Name contenders"
                options={a.names}
                value={picks[a.id] ?? ''}
                onChange={(v) => setPicks((p) => ({ ...p, [a.id]: v }))}
              />
            )}
          </Card>
        ))}
      </div>
    </>
  )
}
