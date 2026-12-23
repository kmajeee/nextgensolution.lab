import crypto from 'crypto';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { isDatabaseConnected } from '../config/db.js';
import { Enquiry } from '../models/Enquiry.js';
import { sendAdminNotificationEmail } from '../services/emailService.js';
import { contactSchema } from '../validation/contactSchema.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000),
  max: Number(process.env.RATE_LIMIT_MAX_REQUESTS || 10),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiries submitted from this connection. Please wait a few minutes and try again.',
  },
});

function generateReferenceId() {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `NSL-${new Date().getFullYear()}-${token}`;
}

function hashIp(ip = '') {
  return crypto.createHash('sha256').update(String(ip)).digest('hex').slice(0, 16);
}

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ns-lab-api',
    database: isDatabaseConnected() ? 'connected' : 'not_configured',
    timestamp: new Date().toISOString(),
  });
});

router.post('/contact', contactLimiter, async (req, res) => {
  // Check honeypot before full validation to silently drop bots
  if (typeof req.body?.website === 'string' && req.body.website.trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Thank you for reaching out to NS Lab.',
    });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return res.status(400).json({
      success: false,
      message: firstIssue?.message || 'Please check the submitted form details.',
      issues: parsed.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  const data = parsed.data;
  const referenceId = generateReferenceId();

  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message:
        'Database storage is not connected yet. Add a valid MONGODB_URI in backend/.env to save enquiries persistently.',
      referenceId,
    });
  }

  try {
    const saved = await Enquiry.create({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      organization: data.organization,
      service: data.service,
      budget: data.budget || 'Prefer to discuss',
      description: data.description,
      referenceId,
      sourceIpHash: hashIp(req.ip),
    });

    const mailResult = await sendAdminNotificationEmail(saved);
    if (mailResult.sent) {
      saved.emailNotified = true;
      await saved.save();
    }

    return res.status(201).json({
      success: true,
      message:
        'Thank you for reaching out to NS Lab. Your project enquiry has been saved and will be reviewed shortly.',
      referenceId: saved.referenceId,
      emailNotified: mailResult.sent,
    });
  } catch (error) {
    console.error('[CONTACT] Failed to process enquiry:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to save your enquiry at the moment. Please try again later.',
    });
  }
});

export default router;
