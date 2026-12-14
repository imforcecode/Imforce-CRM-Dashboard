import { useState, type ReactNode } from 'react'
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { AppDialog } from '@/components/ui/dialog'
import { StatusBadge } from '@/components/ui/badge'
import { Field } from '@/components/ui/text-field'
import { ConfirmDeleteDialog } from '@/components/ConfirmDeleteDialog'
import { useToast } from '@/state/toast-context'

export interface Column {
  key: string
  label: string
  /** Draw the value as a coloured status pill. */
  badge?: boolean
}

export type Row = { id: string } & Record<string, string>

type Mode = { kind: 'view' | 'edit' | 'delete'; id: string } | { kind: 'create' } | null

interface RecordTableProps {
  title: string
  subtitle?: ReactNode
  /** Singular noun for buttons and dialogs, e.g. "candidate". */
  noun: string
  columns: Column[]
  initialRows: Row[]
  /** Extra header buttons, shown before "Add". */
  actions?: ReactNode
  /** Hide create, edit and delete, leaving View only. */
  readOnly?: boolean
}

const icon = 'size-9 rounded-lg text-ink-soft hover:bg-line-soft hover:text-ink'

/**
 * A card with a table of sample records and full CRUD: add, view, edit and
 * delete (with an "Are you sure?" step and Undo). Changes live in memory only.
 */
export function RecordTable({ title, subtitle, noun, columns, initialRows, actions, readOnly }: RecordTableProps) {
  const [rows, setRows] = useState<Row[]>(initialRows)
  const [mode, setMode] = useState<Mode>(null)
  const [draft, setDraft] = useState<Record<string, string>>({})
  const toast = useToast()

  const firstKey = columns[0]?.key ?? 'id'
  const current = mode && mode.kind !== 'create' ? rows.find((r) => r.id === mode.id) : undefined
  const nameOf = (row: Row | undefined) => (row ? (row[firstKey] ?? '') : '')

  const close = () => setMode(null)

  const openEdit = (row: Row) => {
    setDraft({ ...row })
    setMode({ kind: 'edit', id: row.id })
  }

  const openCreate = () => {
    setDraft(Object.fromEntries(columns.map((c) => [c.key, ''])))
    setMode({ kind: 'create' })
  }

  const save = () => {
    if (!mode) return
    if (mode.kind === 'create') {
      const row: Row = { ...draft, id: crypto.randomUUID() }
      setRows((prev) => [row, ...prev])
      toast({ message: `${nameOf(row) || 'New ' + noun} added` })
    } else if (mode.kind === 'edit') {
      setRows((prev) => prev.map((r) => (r.id === mode.id ? { ...r, ...draft, id: r.id } : r)))
      toast({ message: 'Changes saved' })
    }
    close()
  }

  const confirmDelete = () => {
    if (!current) return
    const index = rows.findIndex((r) => r.id === current.id)
    const removed = current
    setRows((prev) => prev.filter((r) => r.id !== removed.id))
    close()
    toast({
      message: `${nameOf(removed)} deleted`,
      onUndo: () =>
        setRows((prev) => {
          const next = [...prev]
          next.splice(index, 0, removed)
          return next
        }),
    })
  }

  const isForm = mode?.kind === 'edit' || mode?.kind === 'create'
  const canSave = isForm && (draft[firstKey] ?? '').trim().length > 0

  return (
    <Card>
      <CardHeader
        title={title}
        subtitle={subtitle}
        action={
          <>
            {actions}
            {readOnly ? null : (
              <Button className="h-10 px-4" onPress={openCreate}>
                <Plus aria-hidden /> Add {noun}
              </Button>
            )}
          </>
        }
      />
      <div className="overflow-x-auto px-2 pb-2">
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className="border-b border-line-soft px-3 py-3 text-left font-medium text-ink-muted">
                  {c.label}
                </th>
              ))}
              <th scope="col" className="border-b border-line-soft px-3 py-3 text-right font-medium text-ink-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-8 text-center text-ink-muted">
                  Nothing here yet.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const name = nameOf(row)
                return (
                  <tr key={row.id} className="[&:last-child>td]:border-b-0">
                    {columns.map((c, i) => {
                      const value = row[c.key] ?? ''
                      return (
                        <td key={c.key} className={`border-b border-line-soft px-3 py-3 ${i === 0 ? 'font-medium text-ink' : 'text-ink-soft'}`}>
                          {c.badge && value ? <StatusBadge text={value} /> : value}
                        </td>
                      )
                    })}
                    <td className="border-b border-line-soft px-3 py-1.5">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className={icon} aria-label={`View ${name}`} onPress={() => setMode({ kind: 'view', id: row.id })}>
                          <Eye aria-hidden />
                        </Button>
                        {readOnly ? null : (
                          <>
                            <Button variant="ghost" size="icon" className={icon} aria-label={`Edit ${name}`} onPress={() => openEdit(row)}>
                              <Pencil aria-hidden />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`${icon} hover:bg-[#fbe4e1] hover:text-destructive`}
                              aria-label={`Delete ${name}`}
                              onPress={() => setMode({ kind: 'delete', id: row.id })}
                            >
                              <Trash2 aria-hidden />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <AppDialog
        isOpen={mode?.kind === 'view' && !!current}
        onOpenChange={(open) => !open && close()}
        eyebrow="View record"
        title={nameOf(current)}
      >
        <dl className="grid grid-cols-[minmax(0,10rem)_1fr] gap-x-4 gap-y-3 text-sm">
          {columns.map((c) => (
            <div key={c.key} className="contents">
              <dt className="text-ink-muted">{c.label}</dt>
              <dd className="text-ink">{current?.[c.key] ?? ''}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-ink-muted">Sample data. Every change will be saved to the audit log with your name and the time.</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" className="h-10 px-4" onPress={close}>
            Close
          </Button>
          {readOnly || !current ? null : (
            <Button className="h-10 px-4" onPress={() => openEdit(current)}>
              <Pencil aria-hidden /> Edit
            </Button>
          )}
        </div>
      </AppDialog>

      <AppDialog
        isOpen={isForm}
        onOpenChange={(open) => !open && close()}
        isDismissable={false}
        eyebrow={mode?.kind === 'create' ? `New ${noun}` : 'Editing'}
        title={mode?.kind === 'create' ? `Add ${noun}` : nameOf(current)}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (canSave) save()
          }}
        >
          {columns.map((c, i) => (
            <Field
              key={c.key}
              label={c.label}
              value={draft[c.key] ?? ''}
              onChange={(v) => setDraft((d) => ({ ...d, [c.key]: v }))}
              isRequired={i === 0}
              autoFocus={i === 0}
            />
          ))}
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="outline" className="h-10 px-4" onPress={close}>
              Cancel
            </Button>
            <Button type="submit" className="h-10 px-4" isDisabled={!canSave}>
              {mode?.kind === 'create' ? `Add ${noun}` : 'Save changes'}
            </Button>
          </div>
        </form>
      </AppDialog>

      <ConfirmDeleteDialog
        name={mode?.kind === 'delete' && current ? nameOf(current) : null}
        onCancel={close}
        onConfirm={confirmDelete}
      />
    </Card>
  )
}
