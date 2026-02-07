# Blurift Mobile

## Overview
Public-facing read-only NBA predictions PWA that reads data from external SQLite databases owned by Blurift Core. Designed to run on Windows 10/11 and be exposed via Cloudflare Tunnel.

## Architecture
- **Frontend**: React 19 + Vite + Tailwind CSS (mobile-first PWA)
- **Backend**: Express 5 on Node.js, port 5000
- **Database**: Reads external SQLite DBs via better-sqlite3 in READ-ONLY mode (WAL, busy_timeout 5000ms)
- **Config**: JSON file in ./config/ directory for admin settings
- **Auth**: Local admin auth, first-run setup via localhost only

## Key Files
- `server/index.ts` - Express server entry point
- `server/routes.ts` - All API routes (public + admin)
- `server/db.ts` - Read-only SQLite connection manager
- `server/config.ts` - Admin config persistence (JSON file)
- `client/src/pages/GamesPage.tsx` - Main games feed
- `client/src/pages/AdminPage.tsx` - Admin config panel
- `client/src/components/GameTile.tsx` - Game card with mascot artwork
- `shared/teams.ts` - All 30 NBA teams with logo mappings
- `shared/types.ts` - Shared TypeScript types

## API Endpoints
- `GET /api/health` - Server health + DB connection status
- `GET /api/teams` - All 30 NBA teams
- `GET /api/games` - All games from configured source
- `GET /api/games/:date` - Games by date
- `GET /api/players` - Players data
- `GET /api/boxscores` - Boxscores data
- `GET /api/markets` - Markets data
- `GET /api/admin/setup-status` - Check if admin needs setup
- `POST /api/admin/setup` - Create admin (localhost only)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/config` - Get current config
- `PUT /api/admin/config` - Update config
- `POST /api/admin/config/rollback` - Rollback to previous config

## Run Steps (Windows)
1. `npm run setup`
2. `npm run build`
3. `npm start`
4. Visit http://localhost:5000

## User Preferences
- No mock/demo/placeholder data
- SQLite databases are external, read-only
- Windows-compatible (no bash scripts)
- All 30 NBA logos stored locally
- GitHub delivery to https://github.com/Flordiaman
