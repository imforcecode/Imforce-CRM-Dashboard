import { Bell, Clock, Search } from 'lucide-react'
import { Button as AriaButton } from 'react-aria-components'
import { Logo } from '@/components/layout/Logo'
import { cn } from '@/lib/utils'
import { WORKSPACES, type RoleId } from '@/data/roles'

interface TopBarProps {
  active: RoleId
  /** Tabs the role may always open. */
  allowed: RoleId[]
  /** Minutes left on each temporary grant. */
  grantMinutesLeft: Partial<Record<RoleId, number>>
  onOpen: (id: RoleId) => void
  onLocked: (id: RoleId) => void
}

const tab = 'inline-flex min-h-10 items-center gap-1.5 rounded-[10px] px-[18px] text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-brand/40'

export function TopBar({ active, allowed, grantMinutesLeft, onOpen, onLocked }: TopBarProps) {
  return (
    <header className="flex flex-wrap items-center gap-x-7 gap-y-4 border-b border-line px-7 py-3.5">
      <Logo />
      <nav aria-label="Workspace" className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-sand p-1">
        {WORKSPACES.map((ws) => {
          const minutes = grantMinutesLeft[ws.id]
          const open = allowed.includes(ws.id) || minutes !== undefined
          const isActive = ws.id === active
          if (!open) {
            return (
              <AriaButton
                key={ws.id}
                onPress={() => onLocked(ws.id)}
                aria-label={`${ws.label} (not part of your role)`}
                className={cn(tab, 'cursor-pointer text-ink-faint hover:bg-white/40 hover:text-[#8f887d]')}
              >
                {ws.label}
              </AriaButton>
            )
          }
          return (
            <AriaButton
              key={ws.id}
              onPress={() => onOpen(ws.id)}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                tab,
                'cursor-pointer',
                isActive
                  ? 'bg-white font-semibold text-navy shadow-[0_1px_2px_rgba(28,27,25,.08)]'
                  : 'text-ink-soft hover:bg-white/55 hover:text-ink',
              )}
            >
              {ws.label}
              {minutes !== undefined ? (
                <span
                  className="inline-flex items-center gap-0.5 rounded-full bg-brand-soft px-1.5 text-[11px] font-semibold text-brand"
                  title="Temporary access"
                >
                  <Clock className="size-3" aria-hidden />
                  {minutes}m<span className="sr-only"> of temporary access left</span>
                </span>
              ) : null}
            </AriaButton>
          )
        })}
      </nav>
      <div className="flex flex-[1_1_240px] items-center justify-end gap-2.5">
        <label className="flex h-[42px] flex-[0_1_300px] items-center gap-2 rounded-xl border border-line bg-white px-3.5 text-sm text-ink-muted focus-within:border-brand">
          <Search className="size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search</span>
          <input
            type="search"
            placeholder="Search candidates, jobs, clients…"
            className="w-full bg-transparent text-ink outline-none placeholder:text-ink-muted"
          />
        </label>
        <AriaButton
          aria-label="Notifications"
          className="grid h-[42px] w-11 cursor-pointer place-items-center rounded-xl border border-line bg-white text-ink outline-none hover:bg-line-soft focus-visible:ring-3 focus-visible:ring-brand/40"
        >
          <Bell className="size-[18px]" aria-hidden />
        </AriaButton>
      </div>
    </header>
  )
}
