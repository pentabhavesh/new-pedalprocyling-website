import express from 'express';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getPageSeo, renderHeadHtml, renderBodyFallback, ROUTE_LIST } from '../shared/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_FILE = path.join(__dirname, '../shared/siteData.json');
const DIST = path.join(__dirname, '../frontend/dist');
const DATA_DIR = path.join(__dirname, 'data');
const ENQ_FILE = path.join(DATA_DIR, 'enquiries.json');

const readSite = () => JSON.parse(fs.readFileSync(SITE_FILE, 'utf8'));
const app = express();
app.set('trust proxy', 1);
app.use(compression());
app.use(cors({ origin: process.env.CORS_ORIGIN || true }));
app.use(express.json({ limit: '50kb' }));

const origin = (req) =>
  (process.env.SITE_URL || `${req.headers['x-forwarded-proto'] || req.protocol}://${req.get('host')}`).replace(/\/+$/, '');

/* ---------------- API ---------------- */
app.get('/health', (_req, res) => res.json({ status: 'OK', time: new Date() }));
app.get('/api/site', (_req, res) => res.json(readSite()));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 60, message: { error: 'Too many requests, please try again later.' } });

const loadEnquiries = () => {
  try { return JSON.parse(fs.readFileSync(ENQ_FILE, 'utf8')); } catch { return []; }
};

app.post('/api/enquiries', limiter, (req, res) => {
  const { type, name, phone, details } = req.body || {};
  const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
  if (!['rental', 'coaching'].includes(type)) return res.status(400).json({ error: 'Invalid type' });
  if (!name || String(name).trim().length < 2) return res.status(400).json({ error: 'Name required' });
  if (!/^[6-9]\d{9}$/.test(cleanPhone)) return res.status(400).json({ error: 'Valid 10-digit mobile required' });

  const record = {
    id: Date.now().toString(36),
    type,
    name: String(name).trim().slice(0, 80),
    phone: cleanPhone,
    details: typeof details === 'object' && details ? JSON.parse(JSON.stringify(details, (_k, v) => (typeof v === 'string' ? v.slice(0, 200) : v))) : {},
    createdAt: new Date().toISOString(),
  };
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const all = loadEnquiries();
    all.push(record);
    fs.writeFileSync(ENQ_FILE, JSON.stringify(all, null, 2));
  } catch (e) {
    console.error('Could not save enquiry', e.message);
  }
  res.status(201).json({ ok: true, id: record.id });
});

app.get('/api/enquiries', (req, res) => {
  if (!process.env.ADMIN_KEY || req.get('x-admin-key') !== process.env.ADMIN_KEY) return res.status(403).json({ error: 'Forbidden' });
  res.json(loadEnquiries().reverse());
});

/* ---------------- SEO files ---------------- */
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin(req)}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const site = readSite();
  const o = origin(req);
  const today = new Date().toISOString().slice(0, 10);
  const urls = ROUTE_LIST(site)
    .map((r) => `  <url>\n    <loc>${o}${r.path === '/' ? '' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${r.path === '/' ? '1.0' : '0.9'}</priority>\n  </url>`)
    .join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
});

/* ---------------- Static React build + SEO injection ---------------- */
app.use(
  express.static(DIST, {
    index: false,
    maxAge: '7d',
    setHeaders: (res, file) => { if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache'); },
  })
);

app.get('*', (req, res) => {
  const indexFile = path.join(DIST, 'index.html');
  if (!fs.existsSync(indexFile)) {
    return res
      .status(200)
      .type('html')
      .send('<h2 style="font-family:sans-serif">Frontend not built yet.</h2><p style="font-family:sans-serif">Run <code>npm run build</code> then restart, or use <code>npm run dev</code> and open <a href="http://localhost:5173">http://localhost:5173</a>.</p>');
  }
  const site = readSite();
  const seo = getPageSeo(site, req.path, origin(req));
  let html = fs.readFileSync(indexFile, 'utf8');
  html = html.replace('<!--SEO-HEAD-->', renderHeadHtml(seo, site)).replace('<!--SEO-BODY-->', renderBodyFallback(seo, site));
  res.status(seo.found ? 200 : 404).type('html').send(html);
});

export default app;
