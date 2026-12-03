import { randomInt } from 'node:crypto';
import { ConservativePlatformAdapter } from './protocol';

const port = Number(process.env.AGENT_PORT || 4545);
const adapter = new ConservativePlatformAdapter();
const pairingCode = String(randomInt(100000, 1000000));
const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

console.log(`[focus-mode-agent] visible tray agent boundary ready on localhost:${port}`);
console.log(`[focus-mode-agent] one-time pairing code: ${pairingCode} (expires ${expiresAt})`);
console.log('[focus-mode-agent] OS focus behavior is intentionally conservative until a platform adapter is configured.');

void adapter.getState();
