import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface InquiryPayload {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
  formLoadedAt?: unknown;
}

interface StoredInquiry {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  submittedAt: string;
}

const ALLOWED_SERVICES = new Set([
  'Consultoria Empresarial',
  'Legalização de Empresas',
  'Recursos Humanos',
  'Contabilidade',
  'Auditoria',
  'Mentoria de Vendas',
  'Processos Administrativos',
  'Outros',
]);

const rateLimitStore = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Prune expired entries periodically to prevent unbounded growth
  if (rateLimitStore.size > 500) {
    for (const [key, times] of rateLimitStore.entries()) {
      const valid = times.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let writeQueue: Promise<void> = Promise.resolve();

function persistInquiry(inquiry: StoredInquiry): Promise<void> {
  const nextWrite = writeQueue.then(async () => {
    const dataDir = path.resolve(__dirname, 'data');
    const filePath = path.join(dataDir, 'inquiries.json');
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredInquiry[] = [];
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }

    existing.push(inquiry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
  });

  writeQueue = nextWrite.catch(() => undefined);
  return nextWrite;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'sheiza-servers' });
  });

  app.post('/api/inquiries', async (req, res) => {
    const clientIp =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        error:
          'Foram enviadas demasiadas solicitações num curto período. Por favor, aguarde alguns minutos e tente novamente.',
      });
      return;
    }

    const body = (req.body ?? {}) as InquiryPayload;

    // Honeypot spam protection
    const honeypot = sanitizeString(body.website, 200);
    if (honeypot.length > 0) {
      res.status(400).json({
        success: false,
        error: 'Solicitação rejeitada pela verificação anti-spam.',
      });
      return;
    }

    // Timing check to filter instant bot posts (< 800ms)
    if (typeof body.formLoadedAt === 'number') {
      const elapsed = Date.now() - body.formLoadedAt;
      if (elapsed >= 0 && elapsed < 800) {
        res.status(400).json({
          success: false,
          error: 'Por favor, reveja os dados do formulário antes de enviar.',
        });
        return;
      }
    }

    const fullName = sanitizeString(body.fullName, 120);
    const companyName = sanitizeString(body.companyName, 140);
    const email = sanitizeString(body.email, 160).toLowerCase();
    const phone = sanitizeString(body.phone, 40);
    const service = sanitizeString(body.service, 80);
    const message = sanitizeString(body.message, 2500);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Indique o seu nome completo.';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Introduza um endereço de email válido.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      fieldErrors.phone = 'Introduza um número de telefone válido.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Seleccione um serviço pretendido válido.';
    }
    if (message.length < 10) {
      fieldErrors.message =
        'Descreva brevemente a sua necessidade (mínimo de 10 caracteres).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        success: false,
        error: 'Por favor, corrija os campos assinalados antes de submeter.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `SHZ-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const record: StoredInquiry = {
      id: referenceId,
      fullName,
      companyName: companyName || 'Não especificado',
      email,
      phone,
      service,
      message,
      submittedAt,
    };

    try {
      await persistInquiry(record);
      res.status(201).json({
        success: true,
        referenceId,
        submittedAt,
        message:
          'A sua solicitação foi registada com sucesso. A equipa da Sheiza Servers entrará em contacto brevemente.',
      });
    } catch (err) {
      console.error('Erro ao gravar solicitação:', err);
      res.status(500).json({
        success: false,
        error:
          'Ocorreu um erro interno ao processar a solicitação. Por favor, contacte-nos directamente por telefone ou WhatsApp.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Sheiza Servers running on http://0.0.0.0:${port}`);
  });
}

startServer();
