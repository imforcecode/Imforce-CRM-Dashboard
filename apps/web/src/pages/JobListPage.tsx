import { PageHeader } from '@/components/PageHeader'
import { RecordTable } from '@/components/RecordTable'
import { JOB_COLUMNS, JOB_ROWS } from '@/data/mock'

export function JobListPage() {
  return (
    <>
      <PageHeader
        title="Job list"
        subtitle="Jobs you publish here appear on the careers page at imforce.co.za. Drafts and closed jobs stay internal."
      />
      <RecordTable
        title="All jobs"
        subtitle="The client's name is never shown on the website."
        noun="job"
        columns={JOB_COLUMNS}
        initialRows={JOB_ROWS}
      />
    </>
  )
}
