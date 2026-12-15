import type { DemoUser, NavItem, RoleId } from '@/data/roles'

export interface PageProps {
  user: DemoUser
  workspace: RoleId
  item: NavItem | undefined
  canEditLeaderboard: boolean
  /** Open another item in the current side panel. */
  go: (navId: string) => void
}
