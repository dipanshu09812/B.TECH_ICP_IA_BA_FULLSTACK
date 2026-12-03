# Testing and verification

## Local checks

- `npm run typecheck` — TypeScript diagnostics across client, server and agent.
- `npm run build` — Vite production build.
- `curl http://localhost:3000/manus-routes.json` — route manifest must return JSON rather than SPA fallback.
- Exercise landing, auth, overview, focus, devices, allow-list, schedules, insights, settings and admin routes from the Preview.

## Production integration checks still required

The remaining release gate is credentialed integration: MongoDB Atlas connection, JWT secret rotation, API ownership and pagination tests, localhost WebSocket pairing against a packaged Electron agent, one complete OS adapter, crash/sleep/wake reconciliation, installer signing, and Vercel/Render environment configuration. No production credential or OS capability is faked in this repository.
