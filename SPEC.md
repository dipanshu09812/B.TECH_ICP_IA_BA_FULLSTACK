# Focus Mode Product Specification

Focus Mode is a personal productivity application that lets a user pair a visible desktop companion with a web dashboard, configure protected applications, start an explicit timed focus session and restore normal computer use when the session ends. The dashboard must never directly control the operating system. The local agent is the only OS-facing component.

The implementation is organized around a responsive React dashboard, an Express API contract, and an Electron agent boundary. This repository contains the working dashboard vertical slice plus the documented server and agent integration seams. Deployment credentials and platform-specific OS behavior remain explicit configuration work rather than invented claims.
