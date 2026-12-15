import type { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import type { Column, Row, Stat } from '@shared/mock'
import { colors, radius } from './theme'

export function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}
      <View style={styles.cardBody}>{children}</View>
    </View>
  )
}

export function StatTiles({ stats }: { stats: Stat[] }) {
  return (
    <View style={styles.tiles}>
      {stats.map((s) => (
        <View key={s.label} style={styles.tile}>
          <Text style={styles.tileValue}>{s.value}</Text>
          <Text style={styles.tileLabel}>{s.label}</Text>
        </View>
      ))}
    </View>
  )
}

export function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  )
}

/** A phone-sized take on the web RecordTable: one card row per record, read-only for now. */
export function RecordList({ columns, rows }: { columns: Column[]; rows: Row[] }) {
  const [first, ...rest] = columns
  const badgeCol = rest.find((c) => c.badge)
  const detailCols = rest.filter((c) => !c.badge)
  return (
    <View>
      {rows.map((row, i) => (
        <View key={row.id} style={[styles.row, i > 0 && styles.rowDivider]}>
          <View style={styles.rowMain}>
            <Text style={styles.rowTitle}>{first ? row[first.key] : row.id}</Text>
            <Text style={styles.rowDetail} numberOfLines={2}>
              {detailCols.map((c) => `${c.label}: ${row[c.key] ?? ''}`).join(' · ')}
            </Text>
          </View>
          {badgeCol && row[badgeCol.key] ? <Badge label={row[badgeCol.key] ?? ''} /> : null}
        </View>
      ))}
    </View>
  )
}

export function ListItem({ title, detail, aside }: { title: string; detail?: string; aside?: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowMain}>
        <Text style={styles.rowTitle}>{title}</Text>
        {detail ? <Text style={styles.rowDetail}>{detail}</Text> : null}
      </View>
      {aside ? <Badge label={aside} /> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginBottom: 14,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.ink },
  cardSubtitle: { fontSize: 13, color: colors.inkMuted, marginTop: 2 },
  cardBody: { marginTop: 10 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
  tile: {
    flexBasis: '47%',
    flexGrow: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
  },
  tileValue: { fontSize: 24, fontWeight: '700', color: colors.ink },
  tileLabel: { fontSize: 12, color: colors.inkMuted, marginTop: 2 },
  badge: {
    backgroundColor: colors.brandSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 8,
    maxWidth: 140,
  },
  badgeText: { fontSize: 12, color: colors.brandDark, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  rowDivider: { borderTopWidth: 1, borderTopColor: colors.lineSoft },
  rowMain: { flex: 1 },
  rowTitle: { fontSize: 15, fontWeight: '500', color: colors.ink },
  rowDetail: { fontSize: 13, color: colors.inkMuted, marginTop: 2 },
})
