# API contract

Base URL: `/api/v1`

All responses use `{ success: boolean, data?: unknown, message?: string, error?: { code: string, message: string } }`.

| Method | Route | Purpose |
|---|---|---|
| POST | `/auth/register` | Create a bcrypt-backed user account |
| POST | `/auth/login` | Issue an access token/session |
| POST | `/auth/logout` | Revoke/clear the active session |
| GET | `/auth/me` | Return the authenticated user |
| POST | `/devices/pair` | Consume a short-lived pairing code |
| GET | `/devices` | List devices owned by the user |
| DELETE | `/devices/:id` | Disconnect an owned device |
| POST | `/sessions` | Create a session only after agent confirmation |
| PATCH | `/sessions/:id` | End or reconcile an owned session |
| GET | `/sessions` | Paginated session history |
| GET/PUT | `/allowlist` | Read or replace allow-list configuration |
| GET/POST/PATCH/DELETE | `/schedules` | Manage recurring schedules |
| GET | `/insights` | Aggregate actual session records |
| GET/PATCH | `/admin/users` | Role-protected admin operations |

The local agent WebSocket message types are documented in `agent/src/protocol.ts`; the browser connects only to localhost and the API stores data, not OS commands.
