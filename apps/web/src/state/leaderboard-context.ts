import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'
import type { LeaderboardEntry } from '@/data/mock'

interface LeaderboardState {
  entries: LeaderboardEntry[]
  setEntries: Dispatch<SetStateAction<LeaderboardEntry[]>>
}

export const LeaderboardContext = createContext<LeaderboardState | null>(null)

export function useLeaderboard(): LeaderboardState {
  const value = useContext(LeaderboardContext)
  if (!value) throw new Error('useLeaderboard must be used inside LeaderboardContext')
  return value
}
