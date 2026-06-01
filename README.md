# TraderPulse — AI SaaS Dashboard

Dashboard de trading con arquitectura decoupled (React + FastAPI), sistema de Gamification con XP, badges y niveles, deploy en Cloud Run + Vercel.

## Arquitectura

```mermaid
graph TD
    Frontend["Frontend\nReact + Vite\nVercel"] -->|REST API| Backend["Backend\nFastAPI\nCloud Run"]
    Backend --> DB["PostgreSQL\nCloud SQL"]
    Backend --> Secrets["Secrets Manager\nGCP"]
    Frontend --> Auth["Auth\nJWT Tokens"]
    Backend --> AI["AI Engine\nClaude API"]
```

## Flujo de Gamification

```mermaid
flowchart TD
    A[Usuario realiza acción] --> B{Tipo de acción}
    B -->|trade| C[+50 XP]
    B -->|analysis| D[+25 XP]
    B -->|watchlist| E[+10 XP]
    B -->|login| F[+5 XP]
    C & D & E & F --> G[Sumar XP al total]
    G --> H{¿Nuevo nivel?}
    H -->|Sí| I[Mostrar notificación de subida]
    H -->|No| J[Actualizar barra de progreso]
    I --> K{¿Badge desbloqueado?}
    K -->|Sí| L[Otorgar badge]
    K -->|No| J
```

## Sistema de niveles

| Nivel | Nombre  | XP mínimo | XP máximo |
|-------|---------|-----------|-----------|
| 1     | Rookie  | 0         | 199       |
| 2     | Trader  | 200       | 499       |
| 3     | Analyst | 500       | 999       |
| 4     | Expert  | 1,000     | 1,999     |
| 5     | Elite   | 2,000     | 3,999     |
| 6     | Legend  | 4,000     | ∞         |

## Diagrama de estados — Gamification

```mermaid
stateDiagram-v2
    [*] --> Rookie
    Rookie --> Trader: XP >= 200
    Trader --> Analyst: XP >= 500
    Analyst --> Expert: XP >= 1000
    Expert --> Elite: XP >= 2000
    Elite --> Legend: XP >= 4000
    Legend --> Legend: nivel máximo
```

## Deploy

- **Frontend**: Vercel (Next.js/Vite)
- **Backend**: Google Cloud Run (FastAPI containerizado)
- **Secrets**: GCP Secret Manager (API keys, DB credentials)
- **DB**: Cloud SQL (PostgreSQL)

## Stack

- React 19 + TypeScript + Vite
- FastAPI (Python) — backend decoupled
- Vitest + React Testing Library
- 44 tests pasando

## Setup local

```bash
npm install
npm run dev
npm test
```
