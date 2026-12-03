export type AgentState = 'unpaired' | 'paired' | 'focusing';

export type AgentMessage =
  | { type: 'hello'; agentVersion: string; operatingSystem: string }
  | { type: 'pairingCode'; code: string; expiresAt: string }
  | { type: 'paired'; deviceId: string }
  | { type: 'getState' }
  | { type: 'state'; state: AgentState; protectedApps: string[] }
  | { type: 'enterFocus'; durationMin: number; allowList: string[] }
  | { type: 'exitFocus' }
  | { type: 'focusStarted'; sessionId: string }
  | { type: 'focusEnded'; reason: 'timer' | 'manual' | 'recovery' };

export interface FocusController {
  enterFocus(allowList: string[]): Promise<{ ok: true } | { ok: false; reason: string }>;
  exitFocus(): Promise<void>;
  getState(): Promise<{ state: AgentState; protectedApps: string[] }>;
}

export class ConservativePlatformAdapter implements FocusController {
  async enterFocus(_allowList: string[]) { return { ok: false as const, reason: 'OS adapter is not configured for this platform yet.' }; }
  async exitFocus() { /* Safe no-op until a platform adapter has recorded reversible state. */ }
  async getState() { return { state: 'paired' as AgentState, protectedApps: [] }; }
}
