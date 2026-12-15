import { Text } from 'react-native'
import {
  APPROVALS,
  HR_STATS,
  LEAD_COLUMNS,
  LEAD_ROWS,
  LEADERBOARD,
  LEADERBOARD_UPDATED,
  LEAVE_COLUMNS,
  LEAVE_ROWS,
  MANAGER_STATS,
  MATCH_COLUMNS,
  MATCH_ROWS,
  RECRUITER_AGENDA,
  RECRUITER_MAIL,
  RECRUITER_STATS,
  SALES_STATS,
  SUPER_STATS,
  TEAM_COLUMNS,
  TEAM_ROWS,
  USER_COLUMNS,
  USER_ROWS,
} from '@shared/mock'
import type { RoleId } from '@shared/roles'
import { Card, ListItem, RecordList, StatTiles } from './components'

function Leaderboard() {
  return (
    <Card title="Leaderboard" subtitle={`Updated ${LEADERBOARD_UPDATED}`}>
      {LEADERBOARD.map((p, i) => (
        <ListItem key={p.id} title={`${i + 1}. ${p.name}`} aside={p.team} />
      ))}
    </Card>
  )
}

/** Each role's Home, cut down for a phone. Same sample data as the web app. */
export function RoleHome({ role }: { role: RoleId }) {
  switch (role) {
    case 'recruitment':
      return (
        <>
          <StatTiles stats={RECRUITER_STATS} />
          <Card title="Today" subtitle="Calls and interviews">
            {RECRUITER_AGENDA.map((a) => (
              <ListItem key={a.time + a.title} title={a.title} detail={a.time} aside={a.kind} />
            ))}
          </Card>
          <Card title="Top matches">
            <RecordList columns={MATCH_COLUMNS} rows={MATCH_ROWS} />
          </Card>
          <Card title="Mail">
            {RECRUITER_MAIL.map((m) => (
              <ListItem key={m.subject} title={m.from} detail={m.subject} />
            ))}
          </Card>
          <Leaderboard />
        </>
      )
    case 'sales':
      return (
        <>
          <StatTiles stats={SALES_STATS} />
          <Card title="Leads">
            <RecordList columns={LEAD_COLUMNS} rows={LEAD_ROWS} />
          </Card>
          <Leaderboard />
        </>
      )
    case 'hr':
      return (
        <>
          <StatTiles stats={HR_STATS} />
          <Card title="Leave requests">
            <RecordList columns={LEAVE_COLUMNS} rows={LEAVE_ROWS} />
          </Card>
        </>
      )
    case 'manager':
      return (
        <>
          <StatTiles stats={MANAGER_STATS} />
          <Card title="Approvals waiting">
            {APPROVALS.map((a) => (
              <ListItem key={a.title} title={a.title} detail={a.detail} aside={a.kind} />
            ))}
          </Card>
          <Card title="Team performance">
            <RecordList columns={TEAM_COLUMNS} rows={TEAM_ROWS} />
          </Card>
          <Leaderboard />
        </>
      )
    case 'super-manager':
      return (
        <>
          <StatTiles stats={SUPER_STATS} />
          <Card title="Users & permissions">
            <RecordList columns={USER_COLUMNS} rows={USER_ROWS} />
          </Card>
          <Leaderboard />
        </>
      )
    default:
      return <Text>Unknown role</Text>
  }
}
