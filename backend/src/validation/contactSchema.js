import { z } from 'zod';

export const ALLOWED_SERVICES = [
  'Website Development',
  'Mobile Application Development',
  'AI & Data Analytics',
  'Digital Marketing',
  'Social Media Management',
  'Content Creation',
  'College Management Software',
  'Academic Project Development',
  'Other',
];

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.')
    .max(100, 'Full name must be under 100 characters.'),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a valid phone number.')
    .max(25, 'Phone number must be under 25 characters.'),
  organization: z.string().trim().max(120).optional().default(''),
  service: z.enum(ALLOWED_SERVICES),
  budget: z.string().trim().max(80).optional().default('Prefer to discuss'),
  description: z
    .string()
    .trim()
    .min(15, 'Project description must be at least 15 characters.')
    .max(3000, 'Project description must be under 3000 characters.'),
  // Honeypot spam trap — must remain empty
  website: z.string().max(0).optional().default(''),
});
