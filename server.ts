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

async function dispatchExternalInquiry(inquiry: StoredInquiry): Promise<{
  configured: boolean;
  delivered: boolean;
  channel?: string;
}> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim() || 'sheizaservers@gmail.com';
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL?.trim() || 'Sheiza Servers <onboarding@resend.dev>';

  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: inquiry.email,
        subject: `[Site Sheiza Servers] Nova Solicitação (${inquiry.service}) — ${inquiry.fullName}`,
        text: [
          `Referência: ${inquiry.id}`,
          `Data: ${inquiry.submittedAt}`,
          `Nome: ${inquiry.fullName}`,
          `Empresa: ${inquiry.companyName}`,
          `Email: ${inquiry.email}`,
          `Telefone: ${inquiry.phone}`,
          `Serviço Pretendido: ${inquiry.service}`,
          '',
          'Mensagem:',
          inquiry.message,
        ].join('\n'),
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      throw new Error(`Resend API error (${response.status}): ${errorBody}`);
    }
    return { configured: true, delivered: true, channel: 'email' };
  }

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
    });

    if (!response.ok) {
      throw new Error(`Webhook delivery error (${response.status})`);
    }
    return { configured: true, delivered: true, channel: 'webhook' };
  }

  return { configured: false, delivered: false };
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
      const externalResult = await dispatchExternalInquiry(record);
      let persistedLocally = false;

      try {
        await persistInquiry(record);
        persistedLocally = true;
      } catch (fsErr) {
        if (!externalResult.delivered) {
          throw fsErr;
        }
        console.warn('Persistência local indisponível em sistema read-only; entrega externa concluída.');
      }

      if (!externalResult.delivered && !persistedLocally) {
        throw new Error('Nenhum canal de gravação ou envio disponível.');
      }

      res.status(201).json({
        success: true,
        referenceId,
        submittedAt,
        message:
          'A sua solicitação foi registada com sucesso. A equipa da Sheiza Servers entrará em contacto brevemente.',
      });
    } catch (err) {
      console.error('Erro ao processar solicitação:', err);
      res.status(500).json({
        success: false,
        error:
          'Não foi possível concluir o envio neste momento. Por favor, contacte-nos directamente por telefone (+258 84 741 8418 / +258 87 846 9816) ou WhatsApp.',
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
