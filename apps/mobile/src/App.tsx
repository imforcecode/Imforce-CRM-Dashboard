import { useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { ROLE_ACCESS, ROLE_LABELS, signedInUser, type RoleId } from '@shared/roles'
import { RoleHome } from './HomeScreens'
import { colors, radius } from './theme'

const firstName = (name: string) => name.split(' ')[0] ?? name

// Mock signed-in user. Roles are set on the backend; the app never lets a
// person pick one. Developers can set EXPO_PUBLIC_DEMO_ROLE to preview another.
const user = signedInUser(process.env.EXPO_PUBLIC_DEMO_ROLE)
const allowed = ROLE_ACCESS[user.role]

export default function App() {
  // Only the workspaces this role may open; a single-workspace role gets no tabs.
  const [role, setRole] = useState<RoleId>(user.role)

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <StatusBar style="dark" />
        <View style={styles.header}>
          <Image source={require('../assets/icon.png')} style={styles.logo} accessibilityIgnoresInvertColors />
          <Text style={styles.brand}>Talent One</Text>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.initials}</Text>
          </View>
        </View>

        {allowed.length > 1 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabs}
            contentContainerStyle={styles.tabsInner}
          >
            {allowed.map((id) => {
              const active = id === role
              return (
                <Pressable
                  key={id}
                  onPress={() => setRole(id)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  style={[styles.tab, active && styles.tabActive]}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{ROLE_LABELS[id]}</Text>
                </Pressable>
              )
            })}
          </ScrollView>
        ) : null}

        <ScrollView style={styles.body} contentContainerStyle={styles.bodyInner}>
          <Text style={styles.greeting}>Good morning, {firstName(user.name)}</Text>
          <Text style={styles.subtitle}>{user.title} · sample data</Text>
          <RoleHome role={role} />
          <Text style={styles.footer}>UI preview. Nothing here is real or comes from a backend yet.</Text>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  logo: { width: 32, height: 32, borderRadius: 16 },
  brand: {
    flex: 1,
    marginLeft: 10,
    fontSize: 18,
    fontWeight: '700',
    color: colors.navy,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  tabs: {
    flexGrow: 0,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  tabsInner: { paddingHorizontal: 12, paddingVertical: 8, gap: 8 },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.sand,
  },
  tabActive: { backgroundColor: colors.brand },
  tabText: { fontSize: 14, fontWeight: '500', color: colors.inkSoft },
  tabTextActive: { color: '#fff' },
  body: { flex: 1 },
  bodyInner: { padding: 16, paddingBottom: 40 },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.ink },
  subtitle: {
    fontSize: 14,
    color: colors.inkMuted,
    marginTop: 2,
    marginBottom: 16,
  },
  footer: {
    fontSize: 12,
    color: colors.inkFaint,
    textAlign: 'center',
    marginTop: 8,
  },
})
