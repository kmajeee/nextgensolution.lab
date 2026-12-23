import { z } from 'zod';

export const PROJECT_CATEGORIES = [
  'Web Applications',
  'Mobile Applications',
  'AI & Machine Learning',
  'IoT & Automation',
  'Education Technology',
];

export const PROJECT_CLASSIFICATIONS = [
  'Prototype',
  'Academic Project',
  'Internal Concept',
];

export const requestOtpSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
});

export const verifyOtpSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Enter the 6-digit OTP sent to your email.'),
});

const safeImageSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === '' ||
      val.startsWith('/') ||
      val.startsWith('https://') ||
      val.startsWith('http://') ||
      /^data:image\/(png|jpeg|jpg|webp|gif);base64,/.test(val),
    { message: 'Image must be a valid URL, path, or uploaded PNG/JPG/WebP image.' }
  );

const safeUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => val === '' || val.startsWith('https://') || val.startsWith('http://'),
    { message: 'Project link must start with http:// or https://.' }
  );

export const createProjectSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters.').max(80),
  subtitle: z.string().trim().min(3, 'Subtitle must be at least 3 characters.').max(140),
  category: z.enum(PROJECT_CATEGORIES),
  classification: z.enum(PROJECT_CLASSIFICATIONS).default('Internal Concept'),
  description: z.string().trim().min(15, 'Description must be at least 15 characters.').max(2000),
  highlights: z.array(z.string().trim().min(1).max(200)).max(8).optional().default([]),
  stack: z.array(z.string().trim().min(1).max(40)).min(1, 'Add at least one technology.').max(12),
  image: safeImageSchema.optional().default(''),
  yearTag: z.string().trim().max(40).optional().default('2026 Build'),
  projectUrl: safeUrlSchema.optional().default(''),
  surface: z.enum(['dark', 'light']).optional().default('dark'),
});
