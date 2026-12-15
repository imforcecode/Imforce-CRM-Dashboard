// Roles and demo users shared by the web, desktop and mobile apps. No icons or
// platform code here, so React Native can import it as-is.

export type RoleId = 'recruitment' | 'sales' | 'hr' | 'manager' | 'super-manager'

/** Top-tab label for each role, in display order. */
export const ROLE_LABELS: Record<RoleId, string> = {
  recruitment: 'Recruitment',
  sales: 'Sales',
  hr: 'HR',
  manager: 'Manager',
  'super-manager': 'Super-manager',
}

export const ROLE_IDS = Object.keys(ROLE_LABELS) as RoleId[]

/**
 * Which top tabs each role may open without an access grant.
 * UI only: the real rule will be enforced by Supabase RLS on the server.
 */
export const ROLE_ACCESS: Record<RoleId, RoleId[]> = {
  recruitment: ['recruitment'],
  sales: ['sales'],
  hr: ['hr'],
  manager: ['recruitment', 'sales', 'manager'],
  'super-manager': ['recruitment', 'sales', 'hr', 'manager', 'super-manager'],
}

/** Roles that may add, edit and remove leaderboard entries. */
export const LEADERBOARD_EDITORS: RoleId[] = ['manager', 'super-manager']

export interface DemoUser {
  name: string
  initials: string
  title: string
  role: RoleId
}

/** Mock signed-in users, one per role, for previewing the UI. */
export const DEMO_USERS: Record<RoleId, DemoUser> = {
  recruitment: { name: 'Nomsa Dlamini', initials: 'ND', title: 'Recruiter', role: 'recruitment' },
  sales: { name: 'Thabo Nkosi', initials: 'TN', title: 'Sales consultant', role: 'sales' },
  hr: { name: 'Lindiwe Mokoena', initials: 'LM', title: 'HR officer', role: 'hr' },
  manager: { name: 'Ruth Naidoo', initials: 'RN', title: 'Manager', role: 'manager' },
  'super-manager': { name: 'Sizwe Mahlangu', initials: 'SM', title: 'Super-manager', role: 'super-manager' },
}

/** How long a temporary access grant lasts, in minutes. */
export const GRANT_MINUTES = 60
