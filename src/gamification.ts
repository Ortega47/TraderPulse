export type Badge = {
  id: string
  name: string
  description: string
  icon: string
  xpRequired: number
}

export type Level = {
  level: number
  name: string
  minXP: number
  maxXP: number
  color: string
}

export const LEVELS: Level[] = [
  { level: 1, name: 'Rookie',      minXP: 0,    maxXP: 199,  color: '#94a3b8' },
  { level: 2, name: 'Trader',      minXP: 200,  maxXP: 499,  color: '#22c55e' },
  { level: 3, name: 'Analyst',     minXP: 500,  maxXP: 999,  color: '#3b82f6' },
  { level: 4, name: 'Expert',      minXP: 1000, maxXP: 1999, color: '#a855f7' },
  { level: 5, name: 'Elite',       minXP: 2000, maxXP: 3999, color: '#f59e0b' },
  { level: 6, name: 'Legend',      minXP: 4000, maxXP: Infinity, color: '#ef4444' },
]

export const BADGES: Badge[] = [
  { id: 'first_trade',   name: 'First Trade',    description: 'Completaste tu primera operación',   icon: '🎯', xpRequired: 0   },
  { id: 'hot_streak',    name: 'Hot Streak',      description: '3 trades positivos consecutivos',    icon: '🔥', xpRequired: 200 },
  { id: 'analyst',       name: 'Market Analyst',  description: 'Revisaste 10 activos distintos',     icon: '📊', xpRequired: 500 },
  { id: 'diversified',   name: 'Diversified',     description: 'Operaste en 3 mercados diferentes',  icon: '🌐', xpRequired: 1000 },
  { id: 'elite_trader',  name: 'Elite Trader',    description: 'Alcanzaste nivel Elite',             icon: '⭐', xpRequired: 2000 },
  { id: 'legend',        name: 'Legend',          description: 'Alcanzaste el nivel máximo',         icon: '👑', xpRequired: 4000 },
]

export function getLevelForXP(xp: number): Level {
  return [...LEVELS].reverse().find((l) => xp >= l.minXP) ?? LEVELS[0]
}

export function getProgressToNextLevel(xp: number): number {
  const current = getLevelForXP(xp)
  if (current.maxXP === Infinity) return 100
  const range = current.maxXP - current.minXP + 1
  const progress = xp - current.minXP
  return Math.min(100, Math.round((progress / range) * 100))
}

export function getUnlockedBadges(xp: number): Badge[] {
  return BADGES.filter((b) => xp >= b.xpRequired)
}

export function getLockedBadges(xp: number): Badge[] {
  return BADGES.filter((b) => xp < b.xpRequired)
}

export function addXP(current: number, amount: number): number {
  return Math.max(0, current + amount)
}

export function getXPForAction(action: 'trade' | 'watchlist' | 'analysis' | 'login'): number {
  const rewards: Record<string, number> = {
    trade:     50,
    watchlist: 10,
    analysis:  25,
    login:     5,
  }
  return rewards[action] ?? 0
}
