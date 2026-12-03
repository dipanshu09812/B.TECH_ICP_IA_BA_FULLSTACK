# Focus Mode

Focus Mode is a calm productivity dashboard paired with a visible local desktop companion. The current build is a working responsive vertical slice: the dashboard persists sessions, allow-list entries and schedules in the browser so the main interaction model can be evaluated immediately.

## Run locally

```bash
npm install
npm run dev
```

The managed preview runs Vite on port 3000. `npm run build` creates the production client bundle and `npm run typecheck` checks all TypeScript sources.

## Architecture boundary

The dashboard is intentionally not an OS controller. A future Electron agent should connect only to `127.0.0.1`, own the `enterFocus`, `exitFocus` and `getState` operations, and expose an always-visible tray UI with an emergency stop. The dashboard is responsible for user intent, configuration, session records and analytics; the agent is responsible for local OS behavior.

## Honest implementation status

The client-side vertical slice is complete and uses a local persistence adapter for previewability. `server/` contains the API starter and envelope conventions; `agent/` contains the message contract and fail-safe platform interface. MongoDB Atlas credentials, JWT signing secret, packaged installers and production deployment credentials are not invented or committed. They are the remaining integration work before production release.

See `docs/architecture.md`, `docs/api-documentation.md`, `docs/testing.md` and `plan.md` for the design and next integration steps.
