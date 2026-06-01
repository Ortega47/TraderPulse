import { describe, it, expect } from 'vitest'
import {
  getLevelForXP,
  getProgressToNextLevel,
  getUnlockedBadges,
  getLockedBadges,
  addXP,
  getXPForAction,
  LEVELS,
  BADGES,
} from './gamification'

describe('getLevelForXP', () => {
  it('returns Rookie for 0 XP', () => {
    expect(getLevelForXP(0).name).toBe('Rookie')
  })

  it('returns Rookie for 199 XP', () => {
    expect(getLevelForXP(199).name).toBe('Rookie')
  })

  it('returns Trader for 200 XP', () => {
    expect(getLevelForXP(200).name).toBe('Trader')
  })

  it('returns Analyst for 500 XP', () => {
    expect(getLevelForXP(500).name).toBe('Analyst')
  })

  it('returns Expert for 1000 XP', () => {
    expect(getLevelForXP(1000).name).toBe('Expert')
  })

  it('returns Elite for 2000 XP', () => {
    expect(getLevelForXP(2000).name).toBe('Elite')
  })

  it('returns Legend for 4000 XP', () => {
    expect(getLevelForXP(4000).name).toBe('Legend')
  })

  it('returns Legend for very high XP', () => {
    expect(getLevelForXP(99999).name).toBe('Legend')
  })
})

describe('getProgressToNextLevel', () => {
  it('returns 0% at start of Rookie level', () => {
    expect(getProgressToNextLevel(0)).toBe(0)
  })

  it('returns 100% at Legend level (max)', () => {
    expect(getProgressToNextLevel(4000)).toBe(100)
  })

  it('returns a value between 0-100 for mid-level XP', () => {
    const p = getProgressToNextLevel(350)
    expect(p).toBeGreaterThan(0)
    expect(p).toBeLessThanOrEqual(100)
  })

  it('caps at 100 if beyond max', () => {
    expect(getProgressToNextLevel(99999)).toBe(100)
  })
})

describe('getUnlockedBadges', () => {
  it('returns first badge at 0 XP', () => {
    const badges = getUnlockedBadges(0)
    expect(badges.length).toBeGreaterThan(0)
    expect(badges[0].id).toBe('first_trade')
  })

  it('returns more badges as XP increases', () => {
    expect(getUnlockedBadges(200).length).toBeGreaterThan(getUnlockedBadges(0).length)
  })

  it('returns all badges at max XP', () => {
    expect(getUnlockedBadges(99999).length).toBe(BADGES.length)
  })
})

describe('getLockedBadges', () => {
  it('returns locked badges below required XP', () => {
    const locked = getLockedBadges(0)
    expect(locked.every((b) => b.xpRequired > 0)).toBe(true)
  })

  it('returns empty array at max XP', () => {
    expect(getLockedBadges(99999).length).toBe(0)
  })

  it('unlocked + locked = total badges', () => {
    const xp = 500
    expect(getUnlockedBadges(xp).length + getLockedBadges(xp).length).toBe(BADGES.length)
  })
})

describe('addXP', () => {
  it('adds XP correctly', () => {
    expect(addXP(100, 50)).toBe(150)
  })

  it('does not go below 0', () => {
    expect(addXP(0, -10)).toBe(0)
  })

  it('handles large values', () => {
    expect(addXP(3900, 200)).toBe(4100)
  })
})

describe('getXPForAction', () => {
  it('returns 50 for trade', () => {
    expect(getXPForAction('trade')).toBe(50)
  })

  it('returns 10 for watchlist', () => {
    expect(getXPForAction('watchlist')).toBe(10)
  })

  it('returns 25 for analysis', () => {
    expect(getXPForAction('analysis')).toBe(25)
  })

  it('returns 5 for login', () => {
    expect(getXPForAction('login')).toBe(5)
  })
})

describe('LEVELS constant', () => {
  it('has 6 levels', () => {
    expect(LEVELS.length).toBe(6)
  })

  it('levels are in ascending XP order', () => {
    for (let i = 1; i < LEVELS.length; i++) {
      expect(LEVELS[i].minXP).toBeGreaterThan(LEVELS[i - 1].minXP)
    }
  })
})
