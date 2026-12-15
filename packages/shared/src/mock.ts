// Sample data shared by the web, desktop and mobile apps.
// Nothing here is real or comes from a backend.

export interface Column {
  key: string
  label: string
  /** Draw the value as a coloured status pill. */
  badge?: boolean
}

export type Row = { id: string } & Record<string, string>

export interface LeaderboardEntry {
  id: string
  name: string
  team: 'Recruitment' | 'Sales'
}

export const LEADERBOARD: LeaderboardEntry[] = [
  { id: 'l1', name: 'Nomsa Dlamini', team: 'Recruitment' },
  { id: 'l2', name: 'Thabo Nkosi', team: 'Sales' },
  { id: 'l3', name: 'Sibusiso Mkhize', team: 'Recruitment' },
  { id: 'l4', name: 'Ayanda Khoza', team: 'Sales' },
  { id: 'l5', name: 'Grace Zulu', team: 'Recruitment' },
]

export const LEADERBOARD_UPDATED = '14 Dec 2026, 08:00'

export interface Stat {
  label: string
  value: string
}

export interface AgendaItem {
  time: string
  kind: string
  title: string
}

export const RECRUITER_STATS: Stat[] = [
  { label: 'New CVs this week', value: '48' },
  { label: 'Unread mail', value: '7' },
  { label: 'Shortlists with clients', value: '2' },
  { label: 'Placements this month', value: '5' },
]

export const RECRUITER_AGENDA: AgendaItem[] = [
  { time: '09:30', kind: 'Call', title: 'Sipho Mthembu · screening' },
  { time: '11:00', kind: 'Interview', title: 'Ayesha Pillay · Teams' },
  { time: '14:00', kind: 'Interview', title: 'Bongani Khumalo · on site' },
  { time: '16:00', kind: 'Call', title: 'Midlands Dairy Co. · shortlist feedback' },
]

export const RECRUITER_MAIL = [
  { from: 'Midlands Dairy Co.', subject: 'Re: Shortlist · Maintenance electrician' },
  { from: 'Priya Naidoo', subject: 'Updated CV attached' },
  { from: 'Hilton Engineering', subject: 'New vacancy: Instrument technician' },
]

export const MATCH_COLUMNS: Column[] = [
  { key: 'candidate', label: 'Candidate' },
  { key: 'job', label: 'Job' },
  { key: 'status', label: 'Status', badge: true },
  { key: 'match', label: 'Match' },
]

export const MATCH_ROWS: Row[] = [
  { id: 'm1', candidate: 'Sipho Mthembu', job: 'Maintenance electrician · Hilton', status: 'Available', match: '94%' },
  { id: 'm2', candidate: 'Ayesha Pillay', job: 'Electrical engineer · Durban', status: 'Interviewing', match: '89%' },
  { id: 'm3', candidate: 'Lwazi Ngcobo', job: 'Maintenance electrician · Hilton', status: 'Available', match: '86%' },
]

export const JOB_COLUMNS: Column[] = [
  { key: 'job', label: 'Job' },
  { key: 'location', label: 'Location' },
  { key: 'client', label: 'Client (internal only)' },
  { key: 'applicants', label: 'Applicants' },
  { key: 'website', label: 'On imforce.co.za', badge: true },
]

export const JOB_ROWS: Row[] = [
  { id: 'j1', job: 'Maintenance electrician', location: 'Hilton, KZN', client: 'Midlands Dairy Co.', applicants: '12', website: 'Live · closes 23 Jan' },
  { id: 'j2', job: 'Instrument technician', location: 'Richards Bay', client: 'Hilton Engineering', applicants: '5', website: 'Live · closes 31 Jan' },
  { id: 'j3', job: 'Electrical engineer', location: 'Durban', client: 'Coastal Health Group', applicants: '0', website: 'Draft · not published' },
  { id: 'j4', job: 'Payroll administrator', location: 'Pietermaritzburg', client: 'Umgeni Foods', applicants: '21', website: 'Closed · removed' },
]

export const BULK_COLUMNS: Column[] = [
  { key: 'file', label: 'File or job' },
  { key: 'direction', label: 'Direction' },
  { key: 'progress', label: 'Progress' },
  { key: 'status', label: 'Status', badge: true },
]

export const BULK_ROWS: Row[] = [
  { id: 'b1', file: 'leads_14-dec.zip', direction: 'Received', progress: '1,000 leads unzipped and imported', status: 'Done' },
  { id: 'b2', file: 'Daily leads to Sales team', direction: 'Sent', progress: '1,000 of 1,000 assigned', status: 'Done' },
  { id: 'b3', file: 'December follow-up email', direction: 'Sent', progress: '620 of 1,000 sent in batches', status: 'Sending' },
  { id: 'b4', file: 'cv_batch_hilton.zip', direction: 'Received', progress: '214 CVs being sorted', status: 'Processing' },
]

export const SALES_STATS: Stat[] = [
  { label: 'Open leads', value: '12' },
  { label: 'Deals in progress', value: '9' },
  { label: 'Invoices due', value: '4' },
  { label: 'Meetings this week', value: '6' },
]

export const LEAD_COLUMNS: Column[] = [
  { key: 'company', label: 'Company' },
  { key: 'contact', label: 'Contact' },
  { key: 'source', label: 'Source' },
  { key: 'stage', label: 'Stage', badge: true },
]

export const LEAD_ROWS: Row[] = [
  { id: 's1', company: 'Umgeni Foods', contact: 'Kevin Pillay', source: 'Website job order', stage: 'New' },
  { id: 's2', company: 'Coastal Health Group', contact: 'Zanele Dube', source: 'Referral', stage: 'Proposal sent' },
  { id: 's3', company: 'Richards Bay Logistics', contact: 'Pieter van Wyk', source: 'Call', stage: 'Meeting booked' },
]

export const HR_STATS: Stat[] = [
  { label: 'Staff and contractors', value: '42' },
  { label: 'Leave requests', value: '3' },
  { label: 'Onboarding in progress', value: '5' },
  { label: 'Documents expiring', value: '2' },
]

export const LEAVE_COLUMNS: Column[] = [
  { key: 'person', label: 'Person' },
  { key: 'type', label: 'Type' },
  { key: 'dates', label: 'Dates' },
  { key: 'status', label: 'Status', badge: true },
]

export const LEAVE_ROWS: Row[] = [
  { id: 'h1', person: 'Sipho Ndlovu', type: 'Annual leave', dates: '20–24 Dec', status: 'Waiting' },
  { id: 'h2', person: 'Grace Zulu', type: 'Family responsibility', dates: '16 Dec', status: 'Approved' },
  { id: 'h3', person: 'Bongani Khumalo', type: 'Sick leave', dates: '11–12 Dec', status: 'Approved' },
]

export const MANAGER_STATS: Stat[] = [
  { label: 'Placements', value: '11' },
  { label: 'Interviews held', value: '34' },
  { label: 'CVs added', value: '212' },
  { label: 'Approvals waiting', value: '6' },
]

export const TEAM_COLUMNS: Column[] = [
  { key: 'person', label: 'Recruiter' },
  { key: 'calls', label: 'Calls' },
  { key: 'interviews', label: 'Interviews' },
  { key: 'placements', label: 'Placements' },
  { key: 'target', label: 'Target', badge: true },
]

export const TEAM_ROWS: Row[] = [
  { id: 't1', person: 'Nomsa Dlamini', calls: '64', interviews: '12', placements: '5', target: 'On track' },
  { id: 't2', person: 'Sibusiso Mkhize', calls: '48', interviews: '9', placements: '3', target: 'On track' },
  { id: 't3', person: 'Grace Zulu', calls: '31', interviews: '6', placements: '1', target: 'Behind' },
]

export const APPROVALS = [
  { title: 'Shortlist · Maintenance electrician', detail: 'From Nomsa Dlamini · 3 candidates', kind: 'Shortlist' },
  { title: 'INV-1042 · Midlands Dairy Co.', detail: 'From Thabo Nkosi', kind: 'Invoice' },
  { title: 'Annual leave · Sipho Ndlovu', detail: '20–24 Dec', kind: 'Leave' },
]

export const SUPER_STATS: Stat[] = [
  { label: 'Active users', value: '27' },
  { label: 'Teams', value: '4' },
  { label: 'Access grants today', value: '3' },
  { label: 'Exports today', value: '5' },
]

export const USER_COLUMNS: Column[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'mfa', label: 'MFA' },
  { key: 'status', label: 'Status', badge: true },
]

export const USER_ROWS: Row[] = [
  { id: 'u1', name: 'Nomsa Dlamini', role: 'Recruiter', mfa: 'On', status: 'Active' },
  { id: 'u2', name: 'Thabo Nkosi', role: 'Sales', mfa: 'On', status: 'Active' },
  { id: 'u3', name: 'Lindiwe Mokoena', role: 'HR', mfa: 'Off', status: 'Invited' },
]

export interface Agent {
  id: string
  job: string
  where: string
  names: string[]
  chosen?: string
  does: string[]
}

export const AGENTS: Agent[] = [
  { id: 'in', job: 'Inbound document scanner', where: 'Imports, Bulk receive, Mail attachments', names: ['Sentinel', 'Gatekeeper', 'Vera', 'Intake'],
    does: ['Scans every file that enters Talent One for viruses and harmful links', 'Reads each CV and sorts it into the right category', 'Flags missing or fake-looking details for a person to check'] },
  { id: 'out', job: 'Outbound document scanner', where: 'Exports, Bulk send, Mail', names: ['Guardian', 'Checkpoint', 'Seal', 'Outpost'],
    does: ['Checks every file before it leaves the system', 'Hides personal details that should not be shared', 'Stops files going to the wrong client and logs every send'] },
  { id: 'mail', job: 'Mail agent', where: 'Mail, for every role', names: ['Courier', 'Iris', 'Mercury', 'Postie'],
    does: ['Scans incoming mail for spam, phishing and unsafe attachments', 'Sorts mail by candidate, client and job', 'Drafts replies for you to approve before they are sent'] },
  { id: 'leads', job: 'Leads & deals agent', where: 'Leads, Deals, Clients', names: ['Closer', 'Hunter', 'Ace', 'Magnet'],
    does: ['Finds companies that are hiring and adds them as leads', 'Scores each lead and deal by how likely it is to close', 'Suggests the next step to close each deal'] },
  { id: 'social', job: 'Social media agent', where: 'Jobs, company news', names: ['Echo', 'Amplify', 'Spark', 'Buzz'],
    does: ['Turns open jobs and company news into posts', 'Schedules posts at the best times', 'Waits for approval before anything is posted'] },
  { id: 'chat', job: 'Chatbot', where: 'Inside Talent One and on the website', names: ['Talente'], chosen: 'Talente',
    does: ['Answers staff questions about candidates, jobs and Talent One', 'Answers candidates and clients on the website', 'Hands over to a person when it is not sure'] },
  { id: 'calls', job: 'Calls agent', where: 'Calls, Calendar, Leads', names: ['Coach', 'Whisper', 'Pulse', 'Dial'],
    does: ['Suggests what to say during a live call', 'Summarises each call and suggests next steps', 'Spots the clients most likely to join Imforce', 'Sets call-back and email-back reminders'] },
]
