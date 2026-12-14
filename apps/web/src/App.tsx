import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AccessCheckDialog } from '@/components/AccessCheckDialog'
import { AskTalente } from '@/components/AskTalente'
import { Toaster } from '@/components/Toaster'
import { SidePanel } from '@/components/layout/SidePanel'
import { TopBar } from '@/components/layout/TopBar'
import { LEADERBOARD, type LeaderboardEntry } from '@/data/mock'
import {
  ACCOUNT_ID,
  DEMO_USERS,
  GRANT_MINUTES,
  LEADERBOARD_EDITORS,
  ROLE_ACCESS,
  getWorkspace,
  type RoleId,
} from '@/data/roles'
import { AccountPage } from '@/pages/AccountPage'
import { AgentsPage } from '@/pages/AgentsPage'
import { BulkPage } from '@/pages/BulkPage'
import { ComingNext } from '@/pages/ComingNext'
import { JobListPage } from '@/pages/JobListPage'
import { RecruitmentHome } from '@/pages/RecruitmentHome'
import { HRHome, ManagerHome, SalesHome, SuperManagerHome } from '@/pages/RoleHomes'
import type { PageProps } from '@/pages/types'
import { LeaderboardContext } from '@/state/leaderboard-context'

function renderPage(props: PageProps, navId: string): ReactNode {
  if (navId === 'bulk') return <BulkPage key={props.workspace} {...props} />
  if (navId === 'jobs') return <JobListPage />
  if (navId === 'agents') return <AgentsPage />
  if (navId !== 'home') return <ComingNext {...props} />
  switch (props.workspace) {
    case 'recruitment':
      return <RecruitmentHome {...props} />
    case 'sales':
      return <SalesHome {...props} />
    case 'hr':
      return <HRHome {...props} />
    case 'manager':
      return <ManagerHome {...props} />
    case 'super-manager':
      return <SuperManagerHome {...props} />
  }
}

/** Expiry time (ms) of each temporary access grant. In memory only. */
type Grants = Partial<Record<RoleId, number>>

export default function App() {
  const [role, setRole] = useState<RoleId>('recruitment')
  const [workspace, setWorkspace] = useState<RoleId>('recruitment')
  const [navId, setNavId] = useState('home')
  const [grants, setGrants] = useState<Grants>({})
  const [locked, setLocked] = useState<RoleId | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>(LEADERBOARD)

  // Tick so grant badges count down and expired grants lock again.
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const user = DEMO_USERS[role]
  const allowed = ROLE_ACCESS[role]

  const minutesLeft = useMemo(() => {
    const out: Partial<Record<RoleId, number>> = {}
    for (const [id, expires] of Object.entries(grants) as [RoleId, number][]) {
      if (expires > now && !allowed.includes(id)) out[id] = Math.max(1, Math.ceil((expires - now) / 60_000))
    }
    return out
  }, [grants, now, allowed])

  const canOpen = (id: RoleId) => allowed.includes(id) || minutesLeft[id] !== undefined

  // If a grant runs out while that tab is open, go back to the person's own tab.
  const current: RoleId = canOpen(workspace) ? workspace : role
  const ws = getWorkspace(current)
  const item = ws.nav.find((n) => n.id === navId)
  const activeNav = navId === ACCOUNT_ID || item ? navId : 'home'

  const openWorkspace = (id: RoleId) => {
    setWorkspace(id)
    if (navId === ACCOUNT_ID || !getWorkspace(id).nav.some((n) => n.id === navId)) setNavId('home')
  }

  const previewRole = (next: RoleId) => {
    setRole(next)
    setWorkspace(next)
    setGrants({})
    setNavId(ACCOUNT_ID)
  }

  const pageProps: PageProps = {
    user,
    workspace: current,
    item,
    canEditLeaderboard: LEADERBOARD_EDITORS.includes(current),
    go: setNavId,
  }

  return (
    <Toaster>
      <LeaderboardContext.Provider value={{ entries: leaders, setEntries: setLeaders }}>
        <div className="min-h-screen bg-canvas text-ink">
          <TopBar
            active={current}
            allowed={allowed}
            grantMinutesLeft={minutesLeft}
            onOpen={openWorkspace}
            onLocked={setLocked}
          />
          <div className="flex flex-col md:flex-row">
            <SidePanel workspace={ws} activeItem={activeNav} onSelect={setNavId} user={user} />
            <main className="min-w-0 flex-1 px-5 pt-7 pb-28 md:px-8">
              {activeNav === ACCOUNT_ID ? (
                <AccountPage user={user} onPreviewRole={previewRole} />
              ) : (
                renderPage(pageProps, activeNav)
              )}
            </main>
          </div>
        </div>
        <AskTalente />
        <AccessCheckDialog
          target={locked ? getWorkspace(locked).label : null}
          onClose={() => setLocked(null)}
          onDemoApprove={() => {
            if (!locked) return
            setGrants((g) => ({ ...g, [locked]: Date.now() + GRANT_MINUTES * 60_000 }))
            setNow(Date.now())
          }}
        />
      </LeaderboardContext.Provider>
    </Toaster>
  )
}
