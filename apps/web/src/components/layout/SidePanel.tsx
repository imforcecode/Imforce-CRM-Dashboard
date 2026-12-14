import { Button as AriaButton } from 'react-aria-components'
import { cn } from '@/lib/utils'
import { ACCOUNT_ID, type DemoUser, type Workspace } from '@/data/roles'

interface SidePanelProps {
  workspace: Workspace
  activeItem: string
  onSelect: (id: string) => void
  user: DemoUser
}

const item =
  'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 text-left text-[15px] font-medium text-[#3a3732] outline-none hover:bg-white/55 focus-visible:ring-3 focus-visible:ring-brand/40'
const itemOn = 'bg-white font-semibold text-navy shadow-[0_1px_2px_rgba(28,27,25,.06)] hover:bg-white'

export function SidePanel({ workspace, activeItem, onSelect, user }: SidePanelProps) {
  return (
    <aside className="flex w-full flex-col border-line px-4 py-5 md:sticky md:top-0 md:h-[calc(100vh-71px)] md:w-[260px] md:shrink-0 md:overflow-y-auto md:border-r">
      <div className="px-1.5 pb-2 text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">{workspace.label}</div>
      <nav aria-label={workspace.label} className="flex flex-col gap-0.5">
        {workspace.nav.map((n) => {
          const Icon = n.icon
          const on = n.id === activeItem
          return (
            <AriaButton
              key={n.id}
              onPress={() => onSelect(n.id)}
              aria-current={on ? 'page' : undefined}
              className={cn(item, on && itemOn)}
            >
              {Icon ? (
                <Icon className="size-5 shrink-0" strokeWidth={1.7} aria-hidden />
              ) : (
                <span
                  aria-hidden
                  className="w-5 shrink-0 rounded border-[1.6px] border-current text-center text-[8.5px] leading-[14px] font-extrabold tracking-tight"
                >
                  {n.glyph}
                </span>
              )}
              <span className="flex-1">
                {n.label}
                {n.glyph === 'ABC' ? <span className="sr-only"> (Always Be Closing)</span> : null}
              </span>
              {n.count ? (
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">{n.count}</span>
              ) : null}
            </AriaButton>
          )
        })}
      </nav>
      <div className="mt-auto pt-10">
        <div className="border-t border-line pt-4">
          <div className="px-1.5 pb-2 text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">Account</div>
          <AriaButton
            onPress={() => onSelect(ACCOUNT_ID)}
            aria-current={activeItem === ACCOUNT_ID ? 'page' : undefined}
            className={cn(item, 'min-h-[60px] border border-line bg-white', activeItem === ACCOUNT_ID && 'border-brand')}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-semibold text-white">
              {user.initials}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-semibold text-ink">{user.name}</span>
              <span className="text-xs font-normal text-ink-muted">{user.title}</span>
            </span>
          </AriaButton>
        </div>
      </div>
    </aside>
  )
}
