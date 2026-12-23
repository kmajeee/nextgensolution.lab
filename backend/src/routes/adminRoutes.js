import crypto from 'crypto';
import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  addProject,
  deleteProjectById,
  getStorageMode,
  listProjects,
  resetProjectsToDefault,
  updateProjectById,
} from '../services/projectStore.js';
import {
  clearAdminOtp,
  isAuthorizedAdminEmail,
  issueAdminOtp,
  requireAdmin,
  signAdminToken,
  verifyAdminOtp,
  verifyAdminToken,
} from '../utils/auth.js';
import { sendAdminOtpEmail } from '../services/emailService.js';
import {
  createProjectSchema,
  requestOtpSchema,
  verifyOtpSchema,
} from '../validation/projectSchema.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please wait a few minutes and try again.',
  },
});

function slugify(title) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  const suffix = crypto.randomBytes(2).toString('hex');
  return `${base || 'project'}-${suffix}`;
}

function defaultImageForCategory(category) {
  if (category === 'Mobile Applications') return '/assets/project-rydr.jpg';
  if (category === 'AI & Machine Learning') return '/assets/project-neurocare.jpg';
  if (category === 'Education Technology') return '/assets/project-campuscore.jpg';
  if (category === 'IoT & Automation') return '/assets/project-trolley.jpg';
  return '/assets/project-pulsebi.jpg';
}

// Public: fetch full live list of website projects
router.get('/projects', async (_req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  try {
    const projects = await listProjects();
    return res.json({
      success: true,
      storage: getStorageMode(),
      projects,
    });
  } catch (error) {
    console.error('[PROJECTS] List error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to load projects.' });
  }
});

// Step 1: Request 6-digit OTP via email
router.post('/admin/request-otp', loginLimiter, async (req, res) => {
  const parsed = requestOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || 'Enter a valid email address.',
    });
  }

  const check = isAuthorizedAdminEmail(parsed.data.email);
  if (check.reason === 'not_configured') {
    return res.status(503).json({
      success: false,
      message: 'Admin email is not configured in backend/.env.',
    });
  }

  if (!check.ok) {
    return res.status(403).json({
      success: false,
      message: 'This email is not authorized for the NS Lab Admin Panel.',
    });
  }

  const issued = await issueAdminOtp(check.email);
  if (!issued.ok && issued.reason === 'cooldown') {
    return res.status(429).json({
      success: false,
      message: `Please wait ${issued.waitSeconds}s before requesting another OTP.`,
      waitSeconds: issued.waitSeconds,
    });
  }

  const mailResult = await sendAdminOtpEmail(check.email, issued.otp, issued.expiresInMinutes);
  if (!mailResult.sent) {
    await clearAdminOtp(check.email);
    return res.status(502).json({
      success: false,
      message:
        'Could not deliver OTP email right now. Please check Gmail SMTP credentials in backend/.env.',
    });
  }

  return res.json({
    success: true,
    message: `A 6-digit verification code has been sent to ${check.email}.`,
    expiresInMinutes: issued.expiresInMinutes,
    cooldownSeconds: issued.cooldownSeconds,
  });
});

// Step 2: Verify 6-digit OTP and issue signed admin session token
router.post('/admin/verify-otp', loginLimiter, async (req, res) => {
  const parsed = verifyOtpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || 'Enter the 6-digit OTP code.',
    });
  }

  const verification = await verifyAdminOtp(parsed.data.email, parsed.data.otp);
  if (!verification.ok) {
    return res.status(401).json({
      success: false,
      message: verification.message || 'Invalid or expired OTP code.',
    });
  }

  const token = signAdminToken(verification.email);
  return res.json({
    success: true,
    token,
    admin: { email: verification.email },
    storage: getStorageMode(),
  });
});

// Verify existing token
router.get('/admin/session', (req, res) => {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  const payload = verifyAdminToken(match ? match[1].trim() : '');
  if (!payload) {
    return res.status(401).json({ success: false, message: 'Not authenticated.' });
  }
  return res.json({
    success: true,
    admin: { email: payload.email },
    storage: getStorageMode(),
  });
});

// Create a new project (protected)
router.post('/admin/projects', requireAdmin, async (req, res) => {
  const parsed = createProjectSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || 'Please check project details.',
      issues: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }

  const data = parsed.data;
  try {
    const created = await addProject({
      id: slugify(data.title),
      title: data.title,
      subtitle: data.subtitle,
      category: data.category,
      classification: data.classification,
      description: data.description,
      highlights: data.highlights,
      stack: data.stack,
      image: data.image || defaultImageForCategory(data.category),
      imageAlt: `${data.title} — ${data.subtitle}`,
      yearTag: data.yearTag || '2026 Build',
      projectUrl: data.projectUrl || '',
      surface: data.surface || 'dark',
      isCustom: true,
    });

    return res.status(201).json({
      success: true,
      message: `"${created.title}" has been published to the website.`,
      storage: getStorageMode(),
      project: created,
    });
  } catch (error) {
    console.error('[ADMIN] Create project error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to save project.' });
  }
});

// Update any existing project (protected)
router.put('/admin/projects/:id', requireAdmin, async (req, res) => {
  const id = String(req.params.id || '').trim();
  if (!id) {
    return res.status(400).json({ success: false, message: 'Project ID is required.' });
  }

  const parsed = createProjectSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || 'Please check project details.',
      issues: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }

  const data = parsed.data;
  try {
    const updated = await updateProjectById(id, {
      title: data.title,
      subtitle: data.subtitle,
      category: data.category,
      classification: data.classification,
      description: data.description,
      highlights: data.highlights,
      stack: data.stack,
      image: data.image || defaultImageForCategory(data.category),
      imageAlt: `${data.title} — ${data.subtitle}`,
      yearTag: data.yearTag || '2026 Build',
      projectUrl: data.projectUrl || '',
      surface: data.surface || 'dark',
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    return res.json({
      success: true,
      message: `"${updated.title}" has been updated.`,
      storage: getStorageMode(),
      project: updated,
    });
  } catch (error) {
    console.error('[ADMIN] Update project error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to update project.' });
  }
});

// Delete any project (protected)
router.delete('/admin/projects/:id', requireAdmin, async (req, res) => {
  const id = String(req.params.id || '').trim();
  if (!id) {
    return res.status(400).json({ success: false, message: 'Project ID is required.' });
  }
  try {
    const removed = await deleteProjectById(id);
    if (!removed) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    return res.json({
      success: true,
      message: 'Project removed from website.',
      storage: getStorageMode(),
    });
  } catch (error) {
    console.error('[ADMIN] Delete project error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to delete project.' });
  }
});

// Restore the 8 default showcase projects (protected)
router.post('/admin/projects/reset', requireAdmin, async (_req, res) => {
  try {
    const projects = await resetProjectsToDefault();
    return res.json({
      success: true,
      message: 'Default showcase projects restored.',
      storage: getStorageMode(),
      projects,
    });
  } catch (error) {
    console.error('[ADMIN] Reset projects error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to restore defaults.' });
  }
});

export default router;
