import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import express, { type NextFunction, type Request, type Response } from 'express';
import { injectRouteSeoIntoHtml } from './src/shared/htmlSeoRenderer.ts';
import { ALL_VALID_ROUTES, isValidAppRoute, SITE_ORIGIN } from './src/shared/seoRoutes.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const SITE_URL = (process.env.APP_URL || SITE_ORIGIN).replace(/\/+$/, '');

const ALLOWED_REASON_CATEGORIES = new Set([
  'General Psychiatric Evaluation',
  'Medication Follow-Up Inquiry',
  'Anxiety or Panic Support',
  'Depression or Mood Support',
  'Adult ADHD Evaluation',
  'Sleep or Insomnia Support',
  'Stress, Burnout, or Trauma Support',
  'Insurance & Self-Pay Question',
]);

const ALLOWED_CONTACT_METHODS = new Set(['Email', 'Phone']);
const ALLOWED_PAYMENT_PREFS = new Set(['Insurance', 'Self-Pay', 'Not Sure Yet']);

interface AppointmentContactRequest {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  stateOfResidence: string;
  preferredContactMethod: string;
  preferredDaysTimes: string;
  reasonCategory: string;
  paymentPreference: string;
  submittedAt: string;
  recipientEmail: string;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function isAllowedExternalHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function forwardAppointmentRequest(record: AppointmentContactRequest): Promise<void> {
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL?.trim();
  const webhookToken = process.env.WHATSAPP_API_TOKEN?.trim();

  if (webhookUrl && isAllowedExternalHttpsUrl(webhookUrl)) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
        },
        body: JSON.stringify({
          event: 'clinic_appointment_request',
          referenceId: record.referenceId,
          fullName: record.fullName,
          email: record.email,
          phone: record.phone,
          stateOfResidence: record.stateOfResidence,
          preferredContactMethod: record.preferredContactMethod,
          preferredDaysTimes: record.preferredDaysTimes,
          reasonCategory: record.reasonCategory,
          paymentPreference: record.paymentPreference,
          submittedAt: record.submittedAt,
        }),
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Do not log patient contact details on relay error
    }
  }
}

function sendCompressedHtml(req: Request, res: Response, statusCode: number, html: string): void {
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const buffer = Buffer.from(html, 'utf-8');

  res.status(statusCode);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Vary', 'Accept-Encoding');

  if (acceptEncoding.includes('br')) {
    res.setHeader('Content-Encoding', 'br');
    res.send(zlib.brotliCompressSync(buffer));
    return;
  }

  if (acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.send(zlib.gzipSync(buffer));
    return;
  }

  res.send(buffer);
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self'",
        "img-src 'self' data: https://images.pexels.com",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; '),
    );

    const hostHeader = String(req.headers.host || '');
    if (hostHeader.toLowerCase().startsWith('www.')) {
      const targetHost = hostHeader.slice(4);
      const proto = req.protocol || 'https';
      res.redirect(301, `${proto}://${targetHost}${req.originalUrl}`);
      return;
    }

    if (
      req.method === 'GET' &&
      req.path.length > 1 &&
      req.path.endsWith('/') &&
      !req.path.startsWith('/api/')
    ) {
      const queryIndex = req.originalUrl.indexOf('?');
      const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
      res.redirect(301, `${req.path.slice(0, -1)}${query}`);
      return;
    }

    next();
  });

  app.use(['/images', '/fonts', '/assets'], (_req, res, next) => {
    if (IS_PROD) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
    next();
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const lastMod = new Date().toISOString().split('T')[0];
    const urlEntries = ALL_VALID_ROUTES.map(
      (route) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${lastMod}</lastmod>
  </url>`,
    ).join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`,
    );
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      clinic: 'Precision Clinician Psychiatry',
      recipient: process.env.CONTACT_RECIPIENT_EMAIL || 'admin@precisionclinicianpsychiatry.com',
    });
  });

  // Strict non-PHI appointment contact endpoint (never logs or persists health info)
  app.post('/api/appointments', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Too many requests from this network. Please wait 15 minutes or email us directly.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;

    const honeypot = sanitizeText(body.companyFax, 100);
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: 'PCP-RECEIVED',
        submittedAt: new Date().toISOString(),
        recipientEmail: process.env.CONTACT_RECIPIENT_EMAIL || 'admin@precisionclinicianpsychiatry.com',
        summary: {
          fullName: 'Visitor',
          reasonCategory: 'General Psychiatric Evaluation',
          stateOfResidence: 'United States',
          preferredContactMethod: 'Email',
        },
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 100);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 32);
    const stateOfResidence = sanitizeText(body.stateOfResidence, 60);
    const rawContactMethod = sanitizeText(body.preferredContactMethod, 20);
    const preferredContactMethod = ALLOWED_CONTACT_METHODS.has(rawContactMethod)
      ? rawContactMethod
      : 'Email';
    const preferredDaysTimes = sanitizeText(body.preferredDaysTimes, 60) || 'Flexible';
    const rawReason = sanitizeText(body.reasonCategory, 80);
    const reasonCategory = ALLOWED_REASON_CATEGORIES.has(rawReason)
      ? rawReason
      : 'General Psychiatric Evaluation';
    const rawPayment = sanitizeText(body.paymentPreference, 40);
    const paymentPreference = ALLOWED_PAYMENT_PREFS.has(rawPayment) ? rawPayment : 'Not Sure Yet';

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (stateOfResidence.length < 2) {
      fieldErrors.stateOfResidence = 'Please select your state of residence.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `PCP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL || 'admin@precisionclinicianpsychiatry.com';

    const requestPayload: AppointmentContactRequest = {
      referenceId,
      fullName,
      email,
      phone,
      stateOfResidence,
      preferredContactMethod,
      preferredDaysTimes,
      reasonCategory,
      paymentPreference,
      submittedAt: new Date().toISOString(),
      recipientEmail,
    };

    await forwardAppointmentRequest(requestPayload);

    res.status(201).json({
      ok: true,
      referenceId: requestPayload.referenceId,
      submittedAt: requestPayload.submittedAt,
      recipientEmail,
      summary: {
        fullName: requestPayload.fullName,
        reasonCategory: requestPayload.reasonCategory,
        stateOfResidence: requestPayload.stateOfResidence,
        preferredContactMethod: requestPayload.preferredContactMethod,
      },
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const urlPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
        if (urlPath.includes('.') || urlPath.startsWith('/api/')) {
          next();
          return;
        }

        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const isKnown = isValidAppRoute(urlPath);
        const routeKey = isKnown ? urlPath : '404';
        const finalHtml = injectRouteSeoIntoHtml(transformed, routeKey, SITE_URL);

        sendCompressedHtml(req, res, isKnown ? 200 : 404, finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '365d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
          }
        },
      }),
    );

    app.get('*', (req: Request, res: Response) => {
      const urlPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
      const baseHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseHtmlPath)) {
        res.status(404).send('Production build not found. Run npm run build first.');
        return;
      }

      const rawHtml = fs.readFileSync(baseHtmlPath, 'utf-8');
      const isKnown = isValidAppRoute(urlPath);
      const routeKey = isKnown ? urlPath : '404';
      const finalHtml = injectRouteSeoIntoHtml(rawHtml, routeKey, SITE_URL);

      sendCompressedHtml(req, res, isKnown ? 200 : 404, finalHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Precision Clinician Psychiatry server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
