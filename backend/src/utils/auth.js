import crypto from 'crypto';
import { isDatabaseConnected } from '../config/db.js';
import { AdminOtp } from '../models/AdminOtp.js';

const fallbackSecret = crypto.randomBytes(32).toString('hex');

// Fallback in-memory OTP store for local dev when MongoDB isn't configured
const memoryOtpStore = new Map();
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const OTP_COOLDOWN_MS = 30 * 1000; // 30 seconds between resends
const MAX_OTP_ATTEMPTS = 5;

function getSigningSecret() {
  return process.env.ADMIN_TOKEN_SECRET?.trim() || fallbackSecret;
}

export function getConfiguredAdminEmail() {
  return (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
}

function safeCompare(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashOtp(email, otp) {
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${email}:${otp}`)
    .digest('hex');
}

export function isAuthorizedAdminEmail(email) {
  const configured = getConfiguredAdminEmail();
  if (!configured) return { ok: false, reason: 'not_configured' };
  const normalized = String(email || '').trim().toLowerCase();
  return {
    ok: safeCompare(normalized, configured),
    email: configured,
  };
}

export async function issueAdminOtp(email) {
  const normalized = String(email || '').trim().toLowerCase();
  const now = Date.now();

  if (isDatabaseConnected()) {
    const existing = await AdminOtp.findOne({ email: normalized }).lean();
    if (existing?.lastSentAt && now - new Date(existing.lastSentAt).getTime() < OTP_COOLDOWN_MS) {
      const waitSeconds = Math.ceil(
        (OTP_COOLDOWN_MS - (now - new Date(existing.lastSentAt).getTime())) / 1000
      );
      return { ok: false, reason: 'cooldown', waitSeconds };
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await AdminOtp.findOneAndUpdate(
      { email: normalized },
      {
        email: normalized,
        hash: hashOtp(normalized, otp),
        expiresAt: new Date(now + OTP_TTL_MS),
        lastSentAt: new Date(now),
        attempts: 0,
      },
      { upsert: true, new: true }
    );
    return {
      ok: true,
      otp,
      expiresInMinutes: 5,
      cooldownSeconds: OTP_COOLDOWN_MS / 1000,
    };
  }

  const existing = memoryOtpStore.get(normalized);
  if (existing && existing.lastSentAt && now - existing.lastSentAt < OTP_COOLDOWN_MS) {
    const waitSeconds = Math.ceil((OTP_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000);
    return { ok: false, reason: 'cooldown', waitSeconds };
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  memoryOtpStore.set(normalized, {
    hash: hashOtp(normalized, otp),
    expiresAt: now + OTP_TTL_MS,
    lastSentAt: now,
    attempts: 0,
  });
  return {
    ok: true,
    otp,
    expiresInMinutes: 5,
    cooldownSeconds: OTP_COOLDOWN_MS / 1000,
  };
}

export async function clearAdminOtp(email) {
  const normalized = String(email || '').trim().toLowerCase();
  if (isDatabaseConnected()) {
    await AdminOtp.deleteOne({ email: normalized });
    return;
  }
  memoryOtpStore.delete(normalized);
}

export async function verifyAdminOtp(email, otp) {
  const normalized = String(email || '').trim().toLowerCase();
  const authCheck = isAuthorizedAdminEmail(normalized);
  if (!authCheck.ok) {
    return { ok: false, message: 'Unauthorized admin email.' };
  }

  const candidateHash = hashOtp(normalized, String(otp || '').trim());

  if (isDatabaseConnected()) {
    const record = await AdminOtp.findOne({ email: normalized });
    if (!record) {
      return { ok: false, message: 'No active OTP found. Please request a new code.' };
    }
    if (Date.now() > new Date(record.expiresAt).getTime()) {
      await AdminOtp.deleteOne({ email: normalized });
      return { ok: false, message: 'OTP has expired. Please request a new code.' };
    }
    if (record.attempts >= MAX_OTP_ATTEMPTS) {
      await AdminOtp.deleteOne({ email: normalized });
      return { ok: false, message: 'Too many invalid attempts. Please request a new code.' };
    }
    if (!safeCompare(candidateHash, record.hash)) {
      record.attempts += 1;
      const remaining = MAX_OTP_ATTEMPTS - record.attempts;
      if (remaining <= 0) {
        await AdminOtp.deleteOne({ email: normalized });
        return { ok: false, message: 'Too many invalid attempts. Please request a new code.' };
      }
      await record.save();
      return {
        ok: false,
        message: `Invalid OTP code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`,
      };
    }

    await AdminOtp.deleteOne({ email: normalized });
    return { ok: true, email: authCheck.email };
  }

  const record = memoryOtpStore.get(normalized);
  if (!record) {
    return { ok: false, message: 'No active OTP found. Please request a new code.' };
  }
  if (Date.now() > record.expiresAt) {
    memoryOtpStore.delete(normalized);
    return { ok: false, message: 'OTP has expired. Please request a new code.' };
  }
  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    memoryOtpStore.delete(normalized);
    return { ok: false, message: 'Too many invalid attempts. Please request a new code.' };
  }
  if (!safeCompare(candidateHash, record.hash)) {
    record.attempts += 1;
    const remaining = MAX_OTP_ATTEMPTS - record.attempts;
    if (remaining <= 0) {
      memoryOtpStore.delete(normalized);
      return { ok: false, message: 'Too many invalid attempts. Please request a new code.' };
    }
    return {
      ok: false,
      message: `Invalid OTP code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`,
    };
  }

  memoryOtpStore.delete(normalized);
  return { ok: true, email: authCheck.email };
}

export function signAdminToken(email) {
  const payload = {
    email,
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  if (!safeCompare(sig, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (payload.role !== 'admin' || !payload.exp || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  const payload = verifyAdminToken(match ? match[1].trim() : '');
  if (!payload) {
    return res.status(401).json({
      success: false,
      message: 'Admin authentication required or session expired. Please sign in again.',
    });
  }
  req.admin = payload;
  return next();
}
