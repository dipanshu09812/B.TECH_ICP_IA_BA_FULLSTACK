# Focus Mode — Implementation Plan

## Scope
Build a polished, responsive Focus Mode dashboard as a working vertical slice with persisted browser state for sessions, devices, allow-list, schedules and insights. Keep cloud API and Electron agent boundaries explicit so the UI never claims to control an operating system directly.

## Architecture
- `client/`: Vite + React + TypeScript single-page dashboard. Route-aware shell, local persistence adapter, countdown state machine, responsive navigation and analytics views.
- `server/`: Express + TypeScript API starter with consistent envelopes, validation seams and ownership-aware route structure. Production persistence/auth wiring is documented and kept separate from the UI adapter.
- `agent/`: Electron/Node TypeScript boundary with localhost WebSocket message types, secure pairing-code generation and a platform adapter interface. OS behavior is intentionally conservative and reports unsupported operations honestly.
- `docs/`: architecture, API contract and testing notes.
- `public/manus-routes.json`: source route manifest for preview and deployment tooling.

## Design
### Candidate styles
- Quiet command center / Swiss editorial — 0.06
- Dark-focus studio / neo-brutalist — 0.08
- Night-shift observatory / soft industrial — 0.07

### Selected style: Quiet command center / Swiss editorial
- **Design movement:** Swiss editorial systems translated into a dark productivity console.
- **Core principles:** high-signal hierarchy, calm contrast, deliberate whitespace, visible system state.
- **Color philosophy:** deep ink surfaces reduce visual noise; an ownable mint-green signal color marks active focus without relying on color alone; warm amber is reserved for attention and schedule context.
- **Layout paradigm:** a persistent left rail anchors navigation while the main content uses asymmetric editorial bands instead of uniform cards.
- **Signature elements:** the Focus Mode monogram, a thin orbital countdown ring, and tiny uppercase system labels.
- **Interaction philosophy:** every consequential action is explicit, reversible, and paired with a plain-language explanation.
- **Animation:** restrained 180–320ms fades and slide-ins; the ring uses a continuous dash offset; no bouncing or distracting loops.
- **Typography system:** Inter for UI and body, JetBrains Mono for timestamps, durations and system labels; bold display numbers create a measurable, technical feel.
- **Brand essence:** a visible pause button for your computer, built for people who want uninterrupted work without hidden control. Personality: calm, exact, protective.
- **Brand voice:** direct and reassuring. Examples: “Make room for one thing.” / “Focus is on. Your protected apps stay available.”
- **Wordmark & logo:** a compact FM monogram made from two offset vertical bars and a cut-out circle, paired with a small-caps wordmark.
- **Signature brand color:** Signal mint `#B8F36A`.

## Delivery
Implement the user-facing app first, then run TypeScript/Vite checks and HTTP verification. Keep external credentials out of source. MongoDB Atlas, JWT secrets, and packaged installers remain deployment configuration items until credentials and target OS requirements are supplied.
