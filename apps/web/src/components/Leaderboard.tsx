import { useState } from 'react'
import { ArrowDown, ArrowUp, Lock, Pencil, Plus, Trash2 } from 'lucide-react'
import { Radio, RadioGroup, Label } from 'react-aria-components'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { AppDialog } from '@/components/ui/dialog'
import { Field } from '@/components/ui/text-field'
import { ConfirmDeleteDialog } from '@/components/ConfirmDeleteDialog'
import { LEADERBOARD_UPDATED, type LeaderboardEntry } from '@/data/mock'
import { useLeaderboard } from '@/state/leaderboard-context'
import { useToast } from '@/state/toast-context'

type Team = LeaderboardEntry['team']
type Editing = { id: string | null; name: string; team: Team } | null

const icon = 'size-9 rounded-lg text-ink-soft hover:bg-line-soft hover:text-ink'

/**
 * Top performers by commission. Shows names only, never figures.
 * Read-only for Recruitment and Sales; Manager and Super-manager get full CRUD.
 */
export function Leaderboard({ canEdit }: { canEdit: boolean }) {
  const { entries, setEntries } = useLeaderboard()
  const [editing, setEditing] = useState<Editing>(null)
  const [deleting, setDeleting] = useState<LeaderboardEntry | null>(null)
  const toast = useToast()

  const move = (index: number, by: -1 | 1) =>
    setEntries((prev) => {
      const next = [...prev]
      const [item] = next.splice(index, 1)
      if (item) next.splice(index + by, 0, item)
      return next
    })

  const save = () => {
    if (!editing || !editing.name.trim()) return
    const { id, name, team } = editing
    if (id) {
      setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, name: name.trim(), team } : e)))
    } else {
      setEntries((prev) => [...prev, { id: crypto.randomUUID(), name: name.trim(), team }])
    }
    setEditing(null)
    toast({ message: id ? 'Leaderboard updated' : `${name.trim()} added to the leaderboard` })
  }

  const confirmDelete = () => {
    if (!deleting) return
    const removed = deleting
    const index = entries.findIndex((e) => e.id === removed.id)
    setEntries((prev) => prev.filter((e) => e.id !== removed.id))
    setDeleting(null)
    toast({
      message: `${removed.name} removed from the leaderboard`,
      onUndo: () =>
        setEntries((prev) => {
          const next = [...prev]
          next.splice(index, 0, removed)
          return next
        }),
    })
  }

  return (
    <Card>
      <CardHeader
        title={
          <>
            Leaderboard <span className="font-sans text-sm font-normal text-ink-muted">· This month</span>
          </>
        }
        subtitle={
          canEdit
            ? 'Top performers by commission earned. You can add, edit, reorder or remove names.'
            : 'Top performers by commission earned'
        }
        action={
          canEdit ? (
            <Button className="h-10 px-4" onPress={() => setEditing({ id: null, name: '', team: 'Recruitment' })}>
              <Plus aria-hidden /> Add
            </Button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-1 text-xs font-medium text-ink-soft">
              <Lock className="size-3" aria-hidden /> Read only
            </span>
          )
        }
      />
      <ol className="px-3 pb-2">
        {entries.map((e, i) => (
          <li key={e.id} className="flex items-center gap-3 border-b border-line-soft px-2 py-2.5 last:border-b-0">
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                i === 0 ? 'bg-navy text-white' : 'bg-sand text-ink-soft'
              }`}
            >
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium text-ink">{e.name}</span>
              <span className="block text-xs text-ink-muted">{e.team}</span>
            </span>
            {canEdit ? (
              <span className="flex gap-0.5">
                <Button variant="ghost" size="icon" className={icon} aria-label={`Move ${e.name} up`} isDisabled={i === 0} onPress={() => move(i, -1)}>
                  <ArrowUp aria-hidden />
                </Button>
                <Button variant="ghost" size="icon" className={icon} aria-label={`Move ${e.name} down`} isDisabled={i === entries.length - 1} onPress={() => move(i, 1)}>
                  <ArrowDown aria-hidden />
                </Button>
                <Button variant="ghost" size="icon" className={icon} aria-label={`Edit ${e.name}`} onPress={() => setEditing({ id: e.id, name: e.name, team: e.team })}>
                  <Pencil aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`${icon} hover:bg-[#fbe4e1] hover:text-destructive`}
                  aria-label={`Remove ${e.name}`}
                  onPress={() => setDeleting(e)}
                >
                  <Trash2 aria-hidden />
                </Button>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="border-t border-line-soft px-5 py-3 text-xs text-ink-muted">Last updated {LEADERBOARD_UPDATED}</p>

      <AppDialog
        isOpen={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
        isDismissable={false}
        eyebrow="Leaderboard"
        title={editing?.id ? 'Edit entry' : 'Add a name'}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(ev) => {
            ev.preventDefault()
            save()
          }}
        >
          <Field
            label="Name"
            value={editing?.name ?? ''}
            onChange={(name) => setEditing((cur) => (cur ? { ...cur, name } : cur))}
            isRequired
            autoFocus
          />
          <RadioGroup
            value={editing?.team ?? 'Recruitment'}
            onChange={(team) => setEditing((cur) => (cur ? { ...cur, team: team as Team } : cur))}
            orientation="horizontal"
            className="flex flex-col gap-1.5"
          >
            <Label className="text-sm font-medium text-ink-soft">Team</Label>
            <div className="flex gap-2">
              {(['Recruitment', 'Sales'] as const).map((t) => (
                <Radio
                  key={t}
                  value={t}
                  className="cursor-pointer rounded-full border border-input bg-white px-4 py-2 text-sm text-ink outline-none data-[focus-visible]:ring-3 data-[focus-visible]:ring-brand/30 data-[selected]:border-brand data-[selected]:bg-brand data-[selected]:font-semibold data-[selected]:text-white"
                >
                  {t}
                </Radio>
              ))}
            </div>
          </RadioGroup>
          <p className="text-xs text-ink-muted">Only names are shown. Commission figures never appear on the leaderboard.</p>
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="outline" className="h-10 px-4" onPress={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" className="h-10 px-4" isDisabled={!editing?.name.trim()}>
              Save
            </Button>
          </div>
        </form>
      </AppDialog>

      <ConfirmDeleteDialog
        name={deleting ? `${deleting.name} from the leaderboard` : null}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </Card>
  )
}
