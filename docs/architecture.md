# Architecture

## Layers

1. **React dashboard** owns authentication UI, user intent, configuration, session history and analytics presentation.
2. **Cloud API** owns authentication, resource ownership, persistence and aggregate analytics. It must never send OS control commands.
3. **Electron agent** runs visibly in the user's tray, binds only to localhost, generates short-lived pairing codes and owns OS-specific focus behavior.
4. **Operating system adapter** implements `enterFocus(allowList)`, `exitFocus()` and `getState()` behind a platform interface. Unsupported operations must return an explicit limitation, never a silent approximation.

## Safety rules

Pairing is explicit and single-use. The agent remains visible, never runs as a hidden public server and keeps an emergency stop available. On crash or restart, it restores normal use before accepting a new session. The browser can close without disabling the local stop path.

## Auth and persistence decision

The production API should use bearer access tokens or secure HTTP-only cookies with `SameSite=None; Secure` for the cross-site preview iframe. Passwords are bcrypt hashes, all request bodies are Zod-validated, and ownership is checked for every resource. MongoDB Atlas is the target data store; this preview intentionally uses a browser adapter until deployment credentials are supplied.
