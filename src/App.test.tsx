import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('TraderPulse App', () => {
  it('renders header branding', () => {
    render(<App />)
    expect(document.querySelector('.tp-logo')).toBeInTheDocument()
    expect(document.querySelector('.tp-logo-text')).toBeInTheDocument()
  })

  it('shows XP info in header', () => {
    render(<App />)
    expect(screen.getByLabelText('XP del usuario')).toBeInTheDocument()
    expect(screen.getByLabelText('Barra de progreso de nivel')).toBeInTheDocument()
  })

  it('renders dashboard tab by default', () => {
    render(<App />)
    expect(screen.getByLabelText('Estadísticas rápidas')).toBeInTheDocument()
    expect(screen.getByLabelText('Acciones rápidas')).toBeInTheDocument()
    expect(screen.getByLabelText('Mercados')).toBeInTheDocument()
  })

  it('renders asset list', () => {
    render(<App />)
    expect(screen.getByLabelText('Lista de activos')).toBeInTheDocument()
    expect(screen.getByLabelText('AAPL')).toBeInTheDocument()
    expect(screen.getByLabelText('BTC')).toBeInTheDocument()
  })

  it('filters assets by market', () => {
    render(<App />)
    fireEvent.click(screen.getByText('crypto'))
    expect(screen.getByLabelText('BTC')).toBeInTheDocument()
    expect(screen.queryByLabelText('AAPL')).not.toBeInTheDocument()
  })

  it('shows all assets when "all" filter is selected', () => {
    render(<App />)
    fireEvent.click(screen.getByText('crypto'))
    fireEvent.click(screen.getByText('all'))
    expect(screen.getByLabelText('AAPL')).toBeInTheDocument()
    expect(screen.getByLabelText('BTC')).toBeInTheDocument()
  })

  it('performs trade action and shows XP toast', async () => {
    render(<App />)
    fireEvent.click(screen.getByLabelText('📈 Simular Trade (+50 XP)'))
    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument()
    })
  })

  it('performs analysis action and shows XP toast', async () => {
    render(<App />)
    fireEvent.click(screen.getByLabelText('🔍 Ver Análisis (+25 XP)'))
    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument()
    })
  })

  it('navigates to trades tab', () => {
    render(<App />)
    fireEvent.click(screen.getByText('💼 Trades'))
    expect(screen.getByLabelText('Historial de trades')).toBeInTheDocument()
  })

  it('shows trade history with buy/sell badges', () => {
    render(<App />)
    fireEvent.click(screen.getByText('💼 Trades'))
    expect(screen.getByLabelText('Trade: AAPL')).toBeInTheDocument()
    expect(screen.getByLabelText('Trade: BTC')).toBeInTheDocument()
  })

  it('navigates to gamification tab', () => {
    render(<App />)
    fireEvent.click(screen.getByText('🏆 Gamification'))
    expect(screen.getByLabelText('Gamification')).toBeInTheDocument()
  })

  it('shows level display in gamification tab', () => {
    render(<App />)
    fireEvent.click(screen.getByText('🏆 Gamification'))
    expect(screen.getByLabelText(/Nivel actual/i)).toBeInTheDocument()
  })

  it('shows progress bar in gamification tab', () => {
    render(<App />)
    fireEvent.click(screen.getByText('🏆 Gamification'))
    expect(screen.getByLabelText('Barra de progreso')).toBeInTheDocument()
  })

  it('shows unlocked badges in gamification', () => {
    render(<App />)
    fireEvent.click(screen.getByText('🏆 Gamification'))
    expect(screen.getByText(/Badges desbloqueados/)).toBeInTheDocument()
  })

  it('shows locked badges in gamification', () => {
    render(<App />)
    fireEvent.click(screen.getByText('🏆 Gamification'))
    expect(screen.getByText(/Badges bloqueados/)).toBeInTheDocument()
  })

  it('shows levels map', () => {
    render(<App />)
    fireEvent.click(screen.getByText('🏆 Gamification'))
    expect(screen.getByLabelText('Mapa de niveles')).toBeInTheDocument()
  })

  it('increases XP after taking an action', async () => {
    render(<App />)
    const xpBefore = screen.getByLabelText('XP del usuario').textContent
    fireEvent.click(screen.getByLabelText('📈 Simular Trade (+50 XP)'))
    await waitFor(() => {
      const xpAfter = screen.getByLabelText('XP del usuario').textContent
      expect(xpAfter).not.toBe(xpBefore)
    })
  })
})
