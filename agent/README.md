# Focus Mode Agent

This folder is the local-only Electron boundary. The current source includes the protocol and a conservative adapter that refuses unsupported OS operations instead of pretending to enforce focus. Production packaging should add Electron's tray window, localhost WebSocket transport, code hashing/single-use validation, restart recovery and one tested platform adapter before shipping an installer.
