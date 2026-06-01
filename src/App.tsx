import { useState } from 'react'
import './App.css'
import {
  getLevelForXP,
  getProgressToNextLevel,
  getUnlockedBadges,
  getLockedBadges,
  addXP,
  getXPForAction,
  LEVELS,
} from './gamification'

type Asset = {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  market: string
}

type Trade = {
  id: number
  symbol: string
  type: 'buy' | 'sell'
  amount: number
  price: number
  date: string
}

const ASSETS: Asset[] = [
  { symbol: 'AAPL',  name: 'Apple Inc.',          price: 189.25, change: 2.35,  changePercent: 1.25,  market: 'stocks' },
  { symbol: 'TSLA',  name: 'Tesla, Inc.',          price: 245.80, change: -3.10, changePercent: -1.25, market: 'stocks' },
  { symbol: 'BTC',   name: 'Bitcoin',              price: 67420,  change: 1250,  changePercent: 1.89,  market: 'crypto' },
  { symbol: 'ETH',   name: 'Ethereum',             price: 3480,   change: -45,   changePercent: -1.28, market: 'crypto' },
  { symbol: 'NVDA',  name: 'NVIDIA Corp.',          price: 875.30, change: 12.40, changePercent: 1.44,  market: 'stocks' },
  { symbol: 'SPY',   name: 'S&P 500 ETF',          price: 519.60, change: 1.80,  changePercent: 0.35,  market: 'etf'    },
  { symbol: 'EUR/USD', name: 'Euro / US Dollar',   price: 1.0854, change: 0.0012, changePercent: 0.11, market: 'forex' },
  { symbol: 'GLD',   name: 'Gold ETF',             price: 218.40, change: 0.90,  changePercent: 0.41,  market: 'etf'    },
]

const INITIAL_TRADES: Trade[] = [
  { id: 1, symbol: 'AAPL', type: 'buy',  amount: 10,  price: 185.00, date: '2026-05-28' },
  { id: 2, symbol: 'BTC',  type: 'sell', amount: 0.5, price: 66000,  date: '2026-05-29' },
  { id: 3, symbol: 'TSLA', type: 'buy',  amount: 5,   price: 250.00, date: '2026-05-30' },
]

const MARKETS = ['all', 'stocks', 'crypto', 'etf', 'forex']
const ACTIONS = [
  { action: 'trade' as const,     label: '📈 Simular Trade',   xp: 50 },
  { action: 'analysis' as const,  label: '🔍 Ver Análisis',    xp: 25 },
  { action: 'watchlist' as const, label: '⭐ Añadir Watchlist', xp: 10 },
  { action: 'login' as const,     label: '🔑 Daily Login',     xp: 5  },
]

export default function App() {
  const [xp, setXP] = useState(350)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'trades' | 'gamification'>('dashboard')
  const [marketFilter, setMarketFilter] = useState('all')
  const [xpToast, setXpToast] = useState<string | null>(null)

  const level = getLevelForXP(xp)
  const progress = getProgressToNextLevel(xp)
  const unlockedBadges = getUnlockedBadges(xp)
  const lockedBadges = getLockedBadges(xp)

  const filteredAssets = ASSETS.filter(
    (a) => marketFilter === 'all' || a.market === marketFilter
  )

  function handleAction(action: 'trade' | 'watchlist' | 'analysis' | 'login') {
    const earned = getXPForAction(action)
    setXP((prev) => addXP(prev, earned))
    setXpToast(`+${earned} XP`)
    setTimeout(() => setXpToast(null), 2000)
  }

  const nextLevel = LEVELS.find((l) => l.level === level.level + 1)

  return (
    <div className="tp-app">
      <header className="tp-header">
        <div className="tp-header-inner">
          <div className="tp-logo">
            <span>📡</span>
            <span className="tp-logo-text">Trader<span className="tp-logo-accent">Pulse</span></span>
          </div>
          <div className="tp-header-xp" aria-label="XP del usuario">
            <div className="tp-level-chip" style={{ background: level.color }}>
              Lv.{level.level} {level.name}
            </div>
            <div className="tp-xp-info">
              <span className="tp-xp-value">{xp} XP</span>
              <div className="tp-xp-bar-mini" aria-label="Barra de progreso de nivel">
                <div className="tp-xp-bar-mini-fill" style={{ width: `${progress}%`, background: level.color }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="tp-nav">
        {(['dashboard', 'trades', 'gamification'] as const).map((tab) => (
          <button
            key={tab}
            className={`tp-nav-btn ${activeTab === tab ? 'tp-nav-btn--active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'dashboard' ? '📊 Dashboard' : tab === 'trades' ? '💼 Trades' : '🏆 Gamification'}
          </button>
        ))}
      </nav>

      <main className="tp-main">
        {xpToast && (
          <div className="tp-toast" role="status" aria-live="polite">{xpToast}</div>
        )}

        {activeTab === 'dashboard' && (
          <>
            <section className="tp-stats-row" aria-label="Estadísticas rápidas">
              <div className="tp-stat-card">
                <span className="tp-stat-icon">📈</span>
                <div>
                  <div className="tp-stat-value">$124,850</div>
                  <div className="tp-stat-label">Portfolio</div>
                </div>
              </div>
              <div className="tp-stat-card tp-stat-card--green">
                <span className="tp-stat-icon">💹</span>
                <div>
                  <div className="tp-stat-value">+8.4%</div>
                  <div className="tp-stat-label">Retorno total</div>
                </div>
              </div>
              <div className="tp-stat-card">
                <span className="tp-stat-icon">🔄</span>
                <div>
                  <div className="tp-stat-value">{INITIAL_TRADES.length}</div>
                  <div className="tp-stat-label">Trades activos</div>
                </div>
              </div>
              <div className="tp-stat-card" style={{ borderColor: level.color }}>
                <span className="tp-stat-icon">⚡</span>
                <div>
                  <div className="tp-stat-value" style={{ color: level.color }}>{xp} XP</div>
                  <div className="tp-stat-label">Nivel {level.name}</div>
                </div>
              </div>
            </section>

            <section className="tp-actions-section" aria-label="Acciones rápidas">
              <h2 className="tp-section-title">Acciones rápidas</h2>
              <div className="tp-actions-grid">
                {ACTIONS.map(({ action, label, xp: xpGain }) => (
                  <button
                    key={action}
                    className="tp-action-btn"
                    onClick={() => handleAction(action)}
                    aria-label={`${label} (+${xpGain} XP)`}
                  >
                    <span>{label}</span>
                    <span className="tp-action-xp">+{xpGain} XP</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="tp-market-section" aria-label="Mercados">
              <h2 className="tp-section-title">Mercados en vivo</h2>
              <div className="tp-market-filters">
                {MARKETS.map((m) => (
                  <button
                    key={m}
                    className={`tp-mfilter ${marketFilter === m ? 'tp-mfilter--active' : ''}`}
                    onClick={() => setMarketFilter(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="tp-asset-list" aria-label="Lista de activos">
                {filteredAssets.map((asset) => (
                  <div key={asset.symbol} className="tp-asset-row" aria-label={asset.symbol}>
                    <div className="tp-asset-symbol">{asset.symbol}</div>
                    <div className="tp-asset-name">{asset.name}</div>
                    <div className="tp-asset-price">${asset.price.toLocaleString()}</div>
                    <div className={`tp-asset-change ${asset.change >= 0 ? 'tp-asset-change--up' : 'tp-asset-change--down'}`}>
                      {asset.change >= 0 ? '▲' : '▼'} {Math.abs(asset.changePercent).toFixed(2)}%
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'trades' && (
          <section className="tp-trades-section" aria-label="Historial de trades">
            <h2 className="tp-section-title">Historial de Trades</h2>
            <div className="tp-trades-list">
              {INITIAL_TRADES.map((trade) => (
                <div key={trade.id} className={`tp-trade-row tp-trade-row--${trade.type}`} aria-label={`Trade: ${trade.symbol}`}>
                  <div className={`tp-trade-type-badge tp-trade-type-badge--${trade.type}`}>
                    {trade.type.toUpperCase()}
                  </div>
                  <div className="tp-trade-symbol">{trade.symbol}</div>
                  <div className="tp-trade-detail">{trade.amount} unidades @ ${trade.price.toLocaleString()}</div>
                  <div className="tp-trade-total">${(trade.amount * trade.price).toLocaleString()}</div>
                  <div className="tp-trade-date">{trade.date}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'gamification' && (
          <section className="tp-gamification" aria-label="Gamification">
            <div className="tp-level-card">
              <div className="tp-level-header">
                <div>
                  <h2 className="tp-level-name" aria-label={`Nivel actual: ${level.name}`} style={{ color: level.color }}>
                    Nivel {level.level} — {level.name}
                  </h2>
                  <p className="tp-level-xp">{xp} XP total</p>
                </div>
                <div className="tp-level-badge-big" style={{ background: level.color }}>
                  Lv.{level.level}
                </div>
              </div>

              <div className="tp-progress-section">
                <div className="tp-progress-label">
                  <span>Progreso al siguiente nivel</span>
                  <span>{progress}%</span>
                </div>
                <div className="tp-progress-bar" aria-label="Barra de progreso">
                  <div
                    className="tp-progress-fill"
                    style={{ width: `${progress}%`, background: level.color }}
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
                {nextLevel && (
                  <p className="tp-progress-next">
                    Siguiente: {nextLevel.name} (necesitas {nextLevel.minXP - xp} XP más)
                  </p>
                )}
                {!nextLevel && (
                  <p className="tp-progress-next">¡Eres una Leyenda! Nivel máximo alcanzado.</p>
                )}
              </div>
            </div>

            <div className="tp-badges-section">
              <h3 className="tp-section-title">Badges desbloqueados ({unlockedBadges.length})</h3>
              <div className="tp-badges-grid">
                {unlockedBadges.map((badge) => (
                  <div key={badge.id} className="tp-badge-card tp-badge-card--unlocked" aria-label={badge.name}>
                    <span className="tp-badge-icon">{badge.icon}</span>
                    <span className="tp-badge-name">{badge.name}</span>
                    <span className="tp-badge-desc">{badge.description}</span>
                  </div>
                ))}
              </div>

              {lockedBadges.length > 0 && (
                <>
                  <h3 className="tp-section-title tp-section-title--locked">Badges bloqueados ({lockedBadges.length})</h3>
                  <div className="tp-badges-grid">
                    {lockedBadges.map((badge) => (
                      <div key={badge.id} className="tp-badge-card tp-badge-card--locked" aria-label={badge.name}>
                        <span className="tp-badge-icon">🔒</span>
                        <span className="tp-badge-name">{badge.name}</span>
                        <span className="tp-badge-desc">{badge.xpRequired} XP requeridos</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="tp-levels-map" aria-label="Mapa de niveles">
              <h3 className="tp-section-title">Mapa de niveles</h3>
              <div className="tp-levels-list">
                {LEVELS.map((l) => (
                  <div
                    key={l.level}
                    className={`tp-level-row ${l.level === level.level ? 'tp-level-row--current' : ''} ${xp >= l.minXP ? 'tp-level-row--reached' : ''}`}
                    aria-label={`Nivel ${l.level}: ${l.name}`}
                  >
                    <div className="tp-level-dot" style={{ background: xp >= l.minXP ? l.color : '#e2e8f0' }} />
                    <span className="tp-level-lname" style={{ color: xp >= l.minXP ? l.color : '#94a3b8' }}>
                      Lv.{l.level} {l.name}
                    </span>
                    <span className="tp-level-range">{l.minXP} XP</span>
                    {l.level === level.level && <span className="tp-level-current-tag">← Tú</span>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="tp-footer">
        <p>TraderPulse — AI SaaS Dashboard · Next.js + FastAPI · Cloud Run + Vercel 🚀</p>
      </footer>
    </div>
  )
}
