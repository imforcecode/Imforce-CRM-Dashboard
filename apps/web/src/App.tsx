import { useState, type ReactNode } from 'react'
import { AskTalente } from '@/components/AskTalente'
import { Toaster } from '@/components/Toaster'
import { SidePanel } from '@/components/layout/SidePanel'
import { TopBar } from '@/components/layout/TopBar'
import { LEADERBOARD, type LeaderboardEntry } from '@/data/mock'
import {
  ACCOUNT_ID,
  LEADERBOARD_EDITORS,
  ROLE_ACCESS,
  getWorkspace,
  signedInUser,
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

// Mock signed-in user. Roles come from the backend; nothing here lets a person
// pick or switch one.
const user = signedInUser(import.meta.env.VITE_DEMO_ROLE)
const allowed = ROLE_ACCESS[user.role]

export default function App() {
  const [workspace, setWorkspace] = useState<RoleId>(user.role)
  const [navId, setNavId] = useState('home')
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>(LEADERBOARD)

  const ws = getWorkspace(workspace)
  const item = ws.nav.find((n) => n.id === navId)
  const activeNav = navId === ACCOUNT_ID || item ? navId : 'home'

  const openWorkspace = (id: RoleId) => {
    if (!allowed.includes(id)) return
    setWorkspace(id)
    if (navId === ACCOUNT_ID || !getWorkspace(id).nav.some((n) => n.id === navId)) setNavId('home')
  }

  const pageProps: PageProps = {
    user,
    workspace,
    item,
    canEditLeaderboard: LEADERBOARD_EDITORS.includes(workspace),
    go: setNavId,
  }

  return (
    <Toaster>
      <LeaderboardContext.Provider value={{ entries: leaders, setEntries: setLeaders }}>
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
          <TopBar active={workspace} allowed={allowed} onOpen={openWorkspace} />
          <div className="flex flex-1 flex-col md:flex-row">
            <SidePanel workspace={ws} activeItem={activeNav} onSelect={setNavId} user={user} />
            <main className="min-w-0 flex-1 px-5 pt-8 pb-28 md:px-10">
              <div className="mx-auto max-w-[1280px]">
                {activeNav === ACCOUNT_ID ? <AccountPage user={user} /> : renderPage(pageProps, activeNav)}
              </div>
            </main>
          </div>
        </div>
        <AskTalente />
      </LeaderboardContext.Provider>
    </Toaster>
  )
}
