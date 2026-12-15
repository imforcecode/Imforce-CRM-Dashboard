import { Bell, Search } from 'lucide-react'
import { Button as AriaButton } from 'react-aria-components'
import { Logo } from '@/components/layout/Logo'
import { cn } from '@/lib/utils'
import { WORKSPACES, type RoleId } from '@/data/roles'

interface TopBarProps {
  active: RoleId
  /** Tabs the signed-in person's role may open. Set on the backend. */
  allowed: RoleId[]
  onOpen: (id: RoleId) => void
}

const tab =
  'inline-flex h-9 cursor-pointer items-center rounded-lg px-4 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-brand/40'

export function TopBar({ active, allowed, onOpen }: TopBarProps) {
  // Only the tabs this role may open; a single-tab role needs no tab strip.
  const tabs = WORKSPACES.filter((ws) => allowed.includes(ws.id))
  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-line bg-canvas/90 px-6 py-3 backdrop-blur md:h-16 md:flex-nowrap md:py-0">
      <div className="md:w-[212px] md:shrink-0">
        <Logo />
      </div>
      {tabs.length > 1 ? (
        <nav aria-label="Workspace" className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-sand p-1">
          {tabs.map((ws) => {
            const isActive = ws.id === active
            return (
              <AriaButton
                key={ws.id}
                onPress={() => onOpen(ws.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  tab,
                  isActive
                    ? 'bg-white font-semibold text-navy shadow-[0_1px_2px_rgba(28,27,25,.08)]'
                    : 'text-ink-soft hover:bg-white/55 hover:text-ink',
                )}
              >
                {ws.label}
              </AriaButton>
            )
          })}
        </nav>
      ) : null}
      <div className="flex flex-[1_1_240px] items-center justify-end gap-2">
        <label className="flex h-10 flex-[0_1_320px] items-center gap-2 rounded-xl border border-line bg-white px-3.5 text-sm text-ink-muted focus-within:border-brand">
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
          className="grid size-10 cursor-pointer place-items-center rounded-xl border border-line bg-white text-ink-soft outline-none hover:bg-line-soft hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/40"
        >
          <Bell className="size-[18px]" aria-hidden />
        </AriaButton>
      </div>
    </header>
  )
}
