import { useState } from 'react'
import { Download, FileArchive, Plus, Send, Upload } from 'lucide-react'
import { Checkbox, FileTrigger } from 'react-aria-components'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { ChipGroup } from '@/components/ui/chip-group'
import { PageHeader } from '@/components/PageHeader'
import { RecordTable } from '@/components/RecordTable'
import { BULK_COLUMNS, BULK_ROWS } from '@/data/mock'
import type { RoleId } from '@/data/roles'
import type { PageProps } from '@/pages/types'
import { useToast } from '@/state/toast-context'

const SEND_ACTIONS: Record<RoleId, string[]> = {
  recruitment: ['Send CVs to a client', 'Email candidates from a template'],
  sales: ['Assign leads to my team', 'Email leads from a template'],
  hr: ['Send documents to staff', 'Email staff from a template'],
  manager: ['Assign leads to my team', 'Email the leads from a template'],
  'super-manager': ['Assign records to a team', 'Email from a template'],
}

const IMPORT_TARGETS = ['CV Database', 'Leads', 'Clients'] as const
const EXPORT_DATA = ['Leads', 'CV Database', 'Clients', 'Invoices'] as const
const FORMATS = ['Excel (.xlsx)', 'CSV'] as const
const WHEN = ['Now', 'Every weekday at 08:00', 'In batches through the day (email)'] as const
const ACCEPTED = ['.csv', '.xlsx', '.xls', '.zip']

function Checkline({ label, hint, defaultSelected }: { label: string; hint?: string; defaultSelected?: boolean }) {
  return (
    <Checkbox defaultSelected={defaultSelected} className="group flex cursor-pointer items-start gap-3 text-sm outline-none">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-input bg-white group-data-[focus-visible]:ring-3 group-data-[focus-visible]:ring-brand/30 group-data-[selected]:border-brand group-data-[selected]:bg-brand">
        <svg viewBox="0 0 18 18" aria-hidden className="size-3.5 fill-none stroke-white stroke-[3] opacity-0 group-data-[selected]:opacity-100">
          <polyline points="2 9 7 14 16 4" />
        </svg>
      </span>
      <span>
        <span className="block font-medium text-ink">{label}</span>
        {hint ? <span className="block text-ink-muted">{hint}</span> : null}
      </span>
    </Checkbox>
  )
}

export function BulkPage({ workspace }: PageProps) {
  const toast = useToast()
  const actions = SEND_ACTIONS[workspace]
  const [files, setFiles] = useState<string[]>([])
  const [target, setTarget] = useState<string>(IMPORT_TARGETS[0])
  const [action, setAction] = useState<string>(actions[0] ?? '')
  const [when, setWhen] = useState<string>(WHEN[0])
  const [exportData, setExportData] = useState<string>(EXPORT_DATA[0])
  const [format, setFormat] = useState<string>(FORMATS[0])

  const notYet = (what: string) => toast({ message: `${what} isn't connected yet. This is the UI only.` })

  return (
    <>
      <PageHeader
        title="Bulk send & receive"
        subtitle="Import, send, receive and export thousands of records in one go."
        actions={
          <>
            <Button variant="outline" className="h-10 bg-white px-4" onPress={() => notYet('Export')}>
              <Download aria-hidden /> Export data
            </Button>
            <Button className="h-10 px-4" onPress={() => notYet('Bulk send')}>
              <Plus aria-hidden /> New bulk send
            </Button>
          </>
        }
      />
      <div className="mb-5 grid gap-5 xl:grid-cols-3">
        <Card>
          <CardHeader title="1 · Import" />
          <div className="flex flex-col gap-5 px-5 pb-5">
            <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-input bg-canvas/60 px-4 py-8 text-center">
              <Upload className="size-6 text-brand" aria-hidden />
              <p className="font-medium text-ink">CSV, Excel or ZIP files</p>
              <FileTrigger
                allowsMultiple
                acceptedFileTypes={ACCEPTED}
                onSelect={(list) => setFiles(list ? Array.from(list, (f) => f.name) : [])}
              >
                <Button variant="outline" className="h-10 bg-white px-4">
                  Browse your computer
                </Button>
              </FileTrigger>
              <p className="text-xs text-ink-muted">Several files at once are fine</p>
            </div>
            {files.length ? (
              <ul className="space-y-1 text-sm text-ink-soft">
                {files.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <FileArchive className="size-4 text-ink-muted" aria-hidden />
                    <span className="truncate">{f}</span>
                  </li>
                ))}
                <li className="text-xs text-ink-muted">Selected only. Nothing is uploaded until the backend is connected.</li>
              </ul>
            ) : null}
            <Checkline
              label="Zip large files before upload"
              hint="Files over 25 MB are compressed on your computer first, so they upload faster"
              defaultSelected
            />
            <ChipGroup label="Import into" options={IMPORT_TARGETS} value={target} onChange={setTarget} />
          </div>
        </Card>
        <Card>
          <CardHeader title="2 · Bulk send" />
          <div className="flex flex-col gap-5 px-5 pb-5">
            <ChipGroup label="What to do" options={actions} value={action} onChange={setAction} />
            <ChipGroup label="When" options={WHEN} value={when} onChange={setWhen} />
            <Button className="h-10 self-start px-4" onPress={() => notYet('Bulk send')}>
              <Send aria-hidden /> Start bulk send
            </Button>
          </div>
        </Card>
        <Card>
          <CardHeader title="3 · Export" />
          <div className="flex flex-col gap-5 px-5 pb-5">
            <ChipGroup label="Data" options={EXPORT_DATA} value={exportData} onChange={setExportData} />
            <ChipGroup label="Format" options={FORMATS} value={format} onChange={setFormat} />
            <Checkline label="Zip the export" />
            <p className="text-xs text-ink-muted">Exports are logged, and the super-manager can see who exported what.</p>
            <Button className="h-10 self-start px-4" onPress={() => notYet('Export')}>
              <Download aria-hidden /> Export
            </Button>
          </div>
        </Card>
      </div>
      <RecordTable title="Received and sent today" noun="job" columns={BULK_COLUMNS} initialRows={BULK_ROWS} />
    </>
  )
}
