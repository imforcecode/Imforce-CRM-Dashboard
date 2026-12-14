import type { ReactNode } from 'react'
import type { Stat } from '@/data/mock'

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] leading-tight font-semibold text-ink">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-ink-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  )
}

export function StatTiles({ stats }: { stats: Stat[] }) {
  return (
    <div className="mb-5 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl border border-border bg-card px-5 py-4">
          <div className="text-sm text-ink-muted">{s.label}</div>
          <div className="mt-1 font-heading text-[32px] leading-none font-semibold text-ink">{s.value}</div>
        </div>
      ))}
    </div>
  )
}
