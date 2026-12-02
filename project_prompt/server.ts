import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  claimAdminRecord,
  createMessage,
  createProject,
  deleteMessage,
  deleteProject,
  getAdminRecord,
  getSiteContent,
  listMessages,
  listProjects,
  toggleMessageRead,
  updateContactInfo,
  updateProfile,
  updateProject,
} from './server/db.ts';
import {
  createAdminToken,
  hashPassword,
  requireAdmin,
  timingSafeEqualsText,
  verifyPassword,
} from './server/auth.ts';
import type { ProjectCategory, XamppFileEntry } from './src/types/portfolio.ts';

const PORT = 3000;
const ALLOWED_CATEGORIES = new Set<ProjectCategory>(['Full-Stack', 'Frontend', 'PHP & MySQL']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeUrl(value: unknown, fallback = '#'): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function getEnvAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || '').trim();
}

function loadXamppBundle(): XamppFileEntry[] {
  const baseDir = path.resolve(process.cwd(), 'xampp-php-mysql');
  const manifest: Array<{ rel: string; title: string; language: XamppFileEntry['language'] }> = [
    { rel: 'database.sql', title: 'MySQL Database Schema & Seed', language: 'sql' },
    { rel: 'config/db.php', title: 'PDO MySQL Connection', language: 'php' },
    { rel: 'index.php', title: 'Bootstrap 5 + PHP Frontend', language: 'php' },
    { rel: 'api/submit_contact.php', title: 'Contact Form MySQL Insert API', language: 'php' },
    { rel: 'admin/setup_admin.php', title: 'One-Time Admin Setup', language: 'php' },
    { rel: 'admin/login.php', title: 'Admin Session Login', language: 'php' },
    { rel: 'admin/dashboard.php', title: 'Protected Admin Dashboard', language: 'php' },
    { rel: 'admin/logout.php', title: 'Session Logout', language: 'php' },
    { rel: 'assets/css/style.css', title: 'White, Gold & Navy Theme + 3D MR CSS', language: 'css' },
    { rel: 'assets/js/main.js', title: 'Bilingual EN/BN & AJAX JS', language: 'js' },
    { rel: 'README_XAMPP.md', title: 'XAMPP & VS Code Guide', language: 'md' },
  ];

  const entries: XamppFileEntry[] = [];
  for (const item of manifest) {
    const resolved = path.resolve(baseDir, item.rel);
    if (!resolved.startsWith(baseDir + path.sep)) continue;
    if (fs.existsSync(resolved)) {
      entries.push({
        path: item.rel,
        title: item.title,
        language: item.language,
        content: fs.readFileSync(resolved, 'utf8'),
      });
    }
  }
  return entries;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '200kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public: Full Portfolio Content (Profile, Contact Info, Projects)
  app.get('/api/portfolio', (_req, res) => {
    res.json(getSiteContent());
  });

  // Public: Portfolio Projects
  app.get('/api/projects', (_req, res) => {
    res.json({ projects: listProjects() });
  });

  // Public: Submit Contact Form
  app.post('/api/contact', (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !subject || !message) {
      res.status(400).json({ error: 'All fields are required.' });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (name.length > 120 || subject.length > 200 || message.length > 5000) {
      res.status(400).json({ error: 'Input exceeds maximum allowed length.' });
      return;
    }

    const saved = createMessage({ name, email, subject, message });
    res.status(201).json({ success: true, message: saved });
  });

  // Admin: Status (Env configured vs first-run claim)
  app.get('/api/admin/status', (_req, res) => {
    const envConfigured = getEnvAdminPassword().length > 0;
    const record = getAdminRecord();
    res.json({
      envConfigured,
      needsSetup: !envConfigured && record === null,
    });
  });

  // Admin: One-time first-run claim
  app.post('/api/admin/claim', (req, res) => {
    if (getEnvAdminPassword().length > 0) {
      res.status(403).json({ error: 'Admin password is managed via server environment configuration.' });
      return;
    }
    if (getAdminRecord() !== null) {
      res.status(409).json({ error: 'Admin account has already been claimed.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (username.length < 3 || username.length > 60) {
      res.status(400).json({ error: 'Username must be between 3 and 60 characters.' });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const passwordHash = hashPassword(password);
    const created = claimAdminRecord(username, passwordHash);
    if (!created) {
      res.status(409).json({ error: 'Admin account has already been claimed.' });
      return;
    }

    const token = createAdminToken(created.username);
    res.status(201).json({ token, username: created.username });
  });

  // Admin: Sign In
  app.post('/api/admin/login', (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password are required.' });
      return;
    }

    const envPass = getEnvAdminPassword();
    if (envPass.length > 0) {
      const expectedUser = (process.env.ADMIN_USERNAME || 'marzia').trim();
      if (timingSafeEqualsText(username, expectedUser) && timingSafeEqualsText(password, envPass)) {
        res.json({ token: createAdminToken(expectedUser), username: expectedUser });
        return;
      }
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const record = getAdminRecord();
    if (!record) {
      res.status(400).json({ error: 'Admin setup is required first.' });
      return;
    }

    if (timingSafeEqualsText(username, record.username) && verifyPassword(password, record.passwordHash)) {
      res.json({ token: createAdminToken(record.username), username: record.username });
      return;
    }

    res.status(401).json({ error: 'Invalid username or password.' });
  });

  // Admin: Verify Token
  app.get('/api/admin/session', requireAdmin, (req, res) => {
    const adminUser = (req as express.Request & { adminUser?: string }).adminUser || 'admin';
    res.json({ authenticated: true, username: adminUser });
  });

  // Admin: Update Profile / About Info
  app.put('/api/admin/profile', requireAdmin, (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const nameEn = typeof body.nameEn === 'string' ? body.nameEn.trim() : '';
    const nameBn = typeof body.nameBn === 'string' ? body.nameBn.trim() : '';
    const roleKickerEn = typeof body.roleKickerEn === 'string' ? body.roleKickerEn.trim() : '';
    const roleKickerBn = typeof body.roleKickerBn === 'string' ? body.roleKickerBn.trim() : '';
    const heroHeadlineEn = typeof body.heroHeadlineEn === 'string' ? body.heroHeadlineEn.trim() : '';
    const heroHeadlineBn = typeof body.heroHeadlineBn === 'string' ? body.heroHeadlineBn.trim() : '';
    const heroLeadEn = typeof body.heroLeadEn === 'string' ? body.heroLeadEn.trim() : '';
    const heroLeadBn = typeof body.heroLeadBn === 'string' ? body.heroLeadBn.trim() : '';
    const aboutTitleEn = typeof body.aboutTitleEn === 'string' ? body.aboutTitleEn.trim() : '';
    const aboutTitleBn = typeof body.aboutTitleBn === 'string' ? body.aboutTitleBn.trim() : '';
    const bioEn = Array.isArray(body.bioEn)
      ? body.bioEn.map((p) => String(p).trim()).filter(Boolean).slice(0, 6)
      : [];
    const bioBn = Array.isArray(body.bioBn)
      ? body.bioBn.map((p) => String(p).trim()).filter(Boolean).slice(0, 6)
      : [];

    if (!nameEn || !nameBn || !heroHeadlineEn || !heroHeadlineBn || bioEn.length === 0 || bioBn.length === 0) {
      res.status(400).json({ error: 'Name, headline, and bio are required in both English and Bangla.' });
      return;
    }

    const updated = updateProfile({
      nameEn: nameEn.slice(0, 100),
      nameBn: nameBn.slice(0, 100),
      roleKickerEn: roleKickerEn.slice(0, 160),
      roleKickerBn: roleKickerBn.slice(0, 160),
      heroHeadlineEn: heroHeadlineEn.slice(0, 220),
      heroHeadlineBn: heroHeadlineBn.slice(0, 220),
      heroLeadEn: heroLeadEn.slice(0, 500),
      heroLeadBn: heroLeadBn.slice(0, 500),
      aboutTitleEn: aboutTitleEn.slice(0, 220),
      aboutTitleBn: aboutTitleBn.slice(0, 220),
      bioEn: bioEn.map((p) => p.slice(0, 1200)),
      bioBn: bioBn.map((p) => p.slice(0, 1200)),
    });

    res.json({ profile: updated });
  });

  // Admin: Update Contact Info & Social Links
  app.put('/api/admin/contact-info', requireAdmin, (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const locationEn = typeof body.locationEn === 'string' ? body.locationEn.trim() : '';
    const locationBn = typeof body.locationBn === 'string' ? body.locationBn.trim() : '';
    const availabilityEn = typeof body.availabilityEn === 'string' ? body.availabilityEn.trim() : '';
    const availabilityBn = typeof body.availabilityBn === 'string' ? body.availabilityBn.trim() : '';

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid contact email address.' });
      return;
    }
    if (!locationEn || !locationBn || !availabilityEn || !availabilityBn) {
      res.status(400).json({ error: 'Location and availability are required in both languages.' });
      return;
    }

    const updated = updateContactInfo({
      email,
      locationEn: locationEn.slice(0, 180),
      locationBn: locationBn.slice(0, 180),
      availabilityEn: availabilityEn.slice(0, 180),
      availabilityBn: availabilityBn.slice(0, 180),
      githubUrl: sanitizeUrl(body.githubUrl, 'https://github.com/marziarahman'),
      linkedinUrl: sanitizeUrl(body.linkedinUrl, 'https://linkedin.com/in/marziarahman'),
      facebookUrl: sanitizeUrl(body.facebookUrl, 'https://facebook.com'),
      whatsappUrl: sanitizeUrl(body.whatsappUrl, '#contact-form'),
    });

    res.json({ contactInfo: updated });
  });

  // Admin: List Contact Messages
  app.get('/api/admin/messages', requireAdmin, (_req, res) => {
    res.json({ messages: listMessages() });
  });

  // Admin: Toggle Message Read Status
  app.patch('/api/admin/messages/:id', requireAdmin, (req, res) => {
    const updated = toggleMessageRead(String(req.params.id));
    if (!updated) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    res.json({ message: updated });
  });

  // Admin: Delete Contact Message
  app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
    const removed = deleteMessage(String(req.params.id));
    if (!removed) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    res.json({ success: true });
  });

  // Admin: Create Project
  app.post('/api/admin/projects', requireAdmin, (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const titleEn = typeof body.titleEn === 'string' ? body.titleEn.trim() : '';
    const titleBn = typeof body.titleBn === 'string' ? body.titleBn.trim() : '';
    const summaryEn = typeof body.summaryEn === 'string' ? body.summaryEn.trim() : '';
    const summaryBn = typeof body.summaryBn === 'string' ? body.summaryBn.trim() : '';
    const detailsEn = typeof body.detailsEn === 'string' ? body.detailsEn.trim() : summaryEn;
    const detailsBn = typeof body.detailsBn === 'string' ? body.detailsBn.trim() : summaryBn;
    const categoryRaw = typeof body.category === 'string' ? body.category : 'Full-Stack';
    const category: ProjectCategory = ALLOWED_CATEGORIES.has(categoryRaw as ProjectCategory)
      ? (categoryRaw as ProjectCategory)
      : 'Full-Stack';
    const techStack = typeof body.techStack === 'string' ? body.techStack.trim() : '';
    const year = typeof body.year === 'string' && body.year.trim() ? body.year.trim() : '2026';

    if (!titleEn || !titleBn || !summaryEn || !summaryBn || !techStack) {
      res.status(400).json({ error: 'Title, summary, and tech stack are required in both languages.' });
      return;
    }

    const project = createProject({
      titleEn: titleEn.slice(0, 180),
      titleBn: titleBn.slice(0, 180),
      summaryEn: summaryEn.slice(0, 1000),
      summaryBn: summaryBn.slice(0, 1000),
      detailsEn: detailsEn.slice(0, 2000),
      detailsBn: detailsBn.slice(0, 2000),
      category,
      techStack: techStack.slice(0, 240),
      year: year.slice(0, 10),
      imageUrl: sanitizeUrl(
        body.imageUrl,
        '/src/assets/images/project_ecommerce_boutique_1795779740356.jpg'
      ),
      liveUrl: sanitizeUrl(body.liveUrl, '#projects'),
      githubUrl: sanitizeUrl(body.githubUrl, 'https://github.com/marziarahman'),
    });

    res.status(201).json({ project });
  });

  // Admin: Update Project
  app.put('/api/admin/projects/:id', requireAdmin, (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const titleEn = typeof body.titleEn === 'string' ? body.titleEn.trim() : '';
    const titleBn = typeof body.titleBn === 'string' ? body.titleBn.trim() : '';
    const summaryEn = typeof body.summaryEn === 'string' ? body.summaryEn.trim() : '';
    const summaryBn = typeof body.summaryBn === 'string' ? body.summaryBn.trim() : '';
    const detailsEn = typeof body.detailsEn === 'string' ? body.detailsEn.trim() : summaryEn;
    const detailsBn = typeof body.detailsBn === 'string' ? body.detailsBn.trim() : summaryBn;
    const categoryRaw = typeof body.category === 'string' ? body.category : 'Full-Stack';
    const category: ProjectCategory = ALLOWED_CATEGORIES.has(categoryRaw as ProjectCategory)
      ? (categoryRaw as ProjectCategory)
      : 'Full-Stack';
    const techStack = typeof body.techStack === 'string' ? body.techStack.trim() : '';
    const year = typeof body.year === 'string' && body.year.trim() ? body.year.trim() : '2026';

    if (!titleEn || !titleBn || !summaryEn || !summaryBn || !techStack) {
      res.status(400).json({ error: 'Title, summary, and tech stack are required.' });
      return;
    }

    const updated = updateProject(String(req.params.id), {
      titleEn: titleEn.slice(0, 180),
      titleBn: titleBn.slice(0, 180),
      summaryEn: summaryEn.slice(0, 1000),
      summaryBn: summaryBn.slice(0, 1000),
      detailsEn: detailsEn.slice(0, 2000),
      detailsBn: detailsBn.slice(0, 2000),
      category,
      techStack: techStack.slice(0, 240),
      year: year.slice(0, 10),
      imageUrl: sanitizeUrl(
        body.imageUrl,
        '/src/assets/images/project_ecommerce_boutique_1795779740356.jpg'
      ),
      liveUrl: sanitizeUrl(body.liveUrl, '#projects'),
      githubUrl: sanitizeUrl(body.githubUrl, 'https://github.com/marziarahman'),
    });

    if (!updated) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ project: updated });
  });

  // Admin: Delete Project
  app.delete('/api/admin/projects/:id', requireAdmin, (req, res) => {
    const removed = deleteProject(String(req.params.id));
    if (!removed) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ success: true });
  });

  // Admin: View/Copy XAMPP PHP & MySQL Source Bundle
  app.get('/api/admin/xampp-bundle', requireAdmin, (_req, res) => {
    res.json({ files: loadXamppBundle() });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Marzia Rahman Portfolio running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
