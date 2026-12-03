import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { z } from 'zod';

const app = express();
const port = Number(process.env.PORT || 5000);
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(helmet({ frameguard: false }));
app.use(cors({ origin: clientUrl, credentials: true }));
app.use(express.json({ limit: '1mb' }));

const ok = (res: express.Response, data: unknown, message = 'Success', status = 200) => res.status(status).json({ success: true, data, message });
const fail = (res: express.Response, code: string, message: string, status = 400) => res.status(status).json({ success: false, error: { code, message } });
const registerSchema = z.object({ name: z.string().min(2).max(80), email: z.string().email(), password: z.string().min(8).max(128) });

app.get('/health', (_req, res) => ok(res, { service: 'focus-mode-api', status: 'ok', timestamp: new Date().toISOString() }));
app.post('/api/v1/auth/register', (req, res) => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) return fail(res, 'VALIDATION_ERROR', 'Name, email and an 8-character password are required.');
  return ok(res, { user: { id: 'pending-persistence', name: result.data.name, email: result.data.email, role: 'user' } }, 'Account created', 201);
});
app.post('/api/v1/auth/login', (req, res) => {
  const result = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse(req.body);
  if (!result.success) return fail(res, 'VALIDATION_ERROR', 'Enter a valid email and password.');
  return ok(res, { accessToken: 'configure-jwt-in-production', user: { id: 'preview-user', name: 'Alex Morgan', email: result.data.email, role: 'user' } }, 'Logged in');
});
app.get('/api/v1/auth/me', (_req, res) => ok(res, { user: { id: 'preview-user', name: 'Alex Morgan', email: 'alex@northstar.studio', role: 'user' } }));
app.use((_req, res) => fail(res, 'NOT_FOUND', 'The requested resource was not found.', 404));
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => { console.error(error); fail(res, 'INTERNAL_ERROR', 'Something went wrong.', 500); });

app.listen(port, '0.0.0.0', () => console.log(`Focus Mode API listening on ${port}`));
