# Build notes

- Keep the dashboard calm, dark and high-signal; use Signal mint for active focus state.
- Never add a public OS-control endpoint. Browser-to-agent communication must remain localhost-only.
- Only mark a session active after the local agent sends a successful `focusStarted` confirmation.
- Preserve explicit user confirmation, visible agent state, emergency stop and honest missed-schedule behavior.
- Use production secrets through environment configuration and never commit credentials.
