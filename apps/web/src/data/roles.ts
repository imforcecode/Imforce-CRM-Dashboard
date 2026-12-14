import {
  ArrowDownUp,
  Bot,
  BriefcaseBusiness,
  Calendar,
  CalendarOff,
  ChartColumn,
  ClipboardCheck,
  FileText,
  FolderOpen,
  Heart,
  House,
  Mail,
  Phone,
  Receipt,
  ScrollText,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  UserRoundCheck,
  Users,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

export type RoleId = 'recruitment' | 'sales' | 'hr' | 'manager' | 'super-manager'

export interface NavItem {
  id: string
  label: string
  /** Lucide icon. Leave out when `glyph` is set. */
  icon?: LucideIcon
  /** Short text badge drawn in place of an icon, e.g. "ABC" on Deals. */
  glyph?: string
  count?: string
  description?: string
}

export interface Workspace {
  id: RoleId
  label: string
  nav: NavItem[]
}

const bulk: NavItem = {
  id: 'bulk',
  label: 'Bulk send & receive',
  icon: ArrowDownUp,
  description: 'Import, send, receive and export thousands of records in one go.',
}

export const WORKSPACES: Workspace[] = [
  {
    id: 'recruitment',
    label: 'Recruitment',
    nav: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'cv', label: 'CV Database', icon: FileText, count: '2,418', description: 'Every CV, sorted into categories. Search, filter, import and tag.' },
      { id: 'mail', label: 'Mail', icon: Mail, count: '7', description: 'Send and receive email with candidates and clients.' },
      { id: 'match', label: 'Matching', icon: Heart, description: 'Match CVs to open jobs and build shortlists.' },
      { id: 'cal', label: 'Calendar', icon: Calendar, description: 'Interviews, client meetings and reminders.' },
      { id: 'calls', label: 'Calls', icon: Phone, description: 'Call log, notes and follow-ups.' },
      { id: 'jobs', label: 'Job list', icon: BriefcaseBusiness, count: '4', description: 'Jobs you publish here appear on the careers page at imforce.co.za.' },
      bulk,
      { id: 'set', label: 'Settings', icon: Settings, description: 'Your recruitment preferences, templates and signatures.' },
    ],
  },
  {
    id: 'sales',
    label: 'Sales',
    nav: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'leads', label: 'Leads', icon: UserRoundCheck, count: '12', description: 'New and open leads from the website, referrals and calls.' },
      { id: 'clients', label: 'Clients', icon: Users, count: '86', description: 'Every client company, contact and agreement.' },
      { id: 'deals', label: 'Deals', glyph: 'ABC', description: 'Deals by stage, from first call to signed agreement. Always Be Closing.' },
      { id: 'inv', label: 'Invoices', icon: Receipt, count: '4', description: 'Placement fees and invoices: draft, sent, paid, overdue.' },
      { id: 'mail', label: 'Mail', icon: Mail, description: 'Send and receive email with leads and clients.' },
      { id: 'cal', label: 'Calendar', icon: Calendar, description: 'Client meetings and follow-ups.' },
      { id: 'calls', label: 'Calls', icon: Phone, description: 'Call log and notes.' },
      bulk,
      { id: 'set', label: 'Settings', icon: Settings, description: 'Sales preferences and templates.' },
    ],
  },
  {
    id: 'hr',
    label: 'HR',
    nav: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'staff', label: 'Staff', icon: Users, count: '42', description: 'Internal staff and placed contractors.' },
      { id: 'leave', label: 'Leave', icon: CalendarOff, count: '3', description: 'Leave requests, balances and the leave calendar.' },
      { id: 'onb', label: 'Onboarding', icon: ClipboardCheck, count: '5', description: 'Checklists for new starters and placed candidates.' },
      { id: 'docs', label: 'Documents', icon: FolderOpen, description: 'Contracts, IDs, policies and certificates.' },
      { id: 'cal', label: 'Calendar', icon: Calendar, description: 'Leave, start dates and reviews.' },
      bulk,
      { id: 'set', label: 'Settings', icon: Settings, description: 'HR policies and leave types.' },
    ],
  },
  {
    id: 'manager',
    label: 'Manager',
    nav: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'perf', label: 'Team performance', icon: ChartColumn, description: 'Activity, placements and revenue per team member.' },
      { id: 'appr', label: 'Approvals', icon: ShieldCheck, count: '6', description: 'Shortlists, invoices, leave and offers waiting for you.' },
      { id: 'rep', label: 'Reports', icon: ScrollText, description: 'Weekly and monthly reports to export.' },
      { id: 'team', label: 'My team', icon: UsersRound, count: '8', description: 'Who is on your team and what they are working on.' },
      { id: 'cal', label: 'Calendar', icon: Calendar, description: 'Team calendar.' },
      bulk,
      { id: 'set', label: 'Settings', icon: Settings, description: 'Team targets and preferences.' },
    ],
  },
  {
    id: 'super-manager',
    label: 'Super-manager',
    nav: [
      { id: 'home', label: 'Home', icon: House },
      { id: 'teams', label: 'All teams', icon: UsersRound, count: '4', description: 'Every team: recruitment, sales, HR and management.' },
      { id: 'users', label: 'Users & permissions', icon: ShieldCheck, count: '27', description: 'Add users, assign roles and choose what each role can see.' },
      { id: 'agents', label: 'AI agents', icon: Bot, description: 'Seven assistants that work across Talent One.' },
      { id: 'rep', label: 'Reports', icon: ScrollText, description: 'Company-wide reports.' },
      { id: 'audit', label: 'Audit log', icon: ScrollText, description: 'Who did what, and when.' },
      bulk,
      { id: 'sys', label: 'System settings', icon: SlidersHorizontal, description: 'Company details, branding, mail, integrations and backups.' },
    ],
  },
]

export function getWorkspace(id: RoleId): Workspace {
  const ws = WORKSPACES.find((w) => w.id === id)
  if (!ws) throw new Error(`Unknown workspace: ${id}`)
  return ws
}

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

/** Side-panel id for the Account page, kept apart from each role's menu. */
export const ACCOUNT_ID = 'account'
