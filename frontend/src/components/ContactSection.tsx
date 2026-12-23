import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BUDGET_OPTIONS, CONTACT_SERVICE_OPTIONS } from '../data/process';

const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(100, 'Name must be under 100 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25, 'Phone number seems too long.'),
  organization: z
    .string()
    .trim()
    .max(120, 'Organization name must be under 120 characters.')
    .optional()
    .or(z.literal('')),
  service: z.enum(CONTACT_SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a service.' }),
  }),
  budget: z.string().optional(),
  description: z
    .string()
    .trim()
    .min(15, 'Please share a brief project description (at least 15 characters).')
    .max(3000, 'Description must be under 3000 characters.'),
  // Honeypot spam trap — real users leave this empty
  website: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

interface ContactSectionProps {
  preselectedService?: string;
  preselectedNote?: string;
}

type SubmitFeedback = {
  type: 'success' | 'error';
  message: string;
  referenceId?: string;
} | null;

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  preselectedNote,
}) => {
  const [feedback, setFeedback] = useState<SubmitFeedback>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      service: 'Website Development',
      budget: 'Prefer to discuss',
      description: '',
      website: '',
    },
  });

  useEffect(() => {
    if (
      preselectedService &&
      CONTACT_SERVICE_OPTIONS.includes(
        preselectedService as (typeof CONTACT_SERVICE_OPTIONS)[number]
      )
    ) {
      setValue('service', preselectedService as (typeof CONTACT_SERVICE_OPTIONS)[number]);
    }
  }, [preselectedService, setValue]);

  useEffect(() => {
    if (preselectedNote) {
      setValue('description', preselectedNote);
    }
  }, [preselectedNote, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setFeedback(null);
    const endpoint = `${SITE_CONFIG.apiBaseUrl}/api/contact`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        referenceId?: string;
        error?: string;
      } | null;

      if (!response.ok) {
        setFeedback({
          type: 'error',
          message:
            payload?.message ||
            payload?.error ||
            'Unable to submit your enquiry right now. Please try again shortly.',
        });
        return;
      }

      setFeedback({
        type: 'success',
        message:
          payload?.message ||
          'Thank you for reaching out to NS Lab. Your enquiry has been received.',
        referenceId: payload?.referenceId,
      });

      reset({
        fullName: '',
        email: '',
        phone: '',
        organization: '',
        service: values.service,
        budget: 'Prefer to discuss',
        description: '',
        website: '',
      });
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Could not connect to the NS Lab server. Ensure the backend service is running on port 5000.',
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-stone-brand px-6 py-24 text-obsidian sm:px-10 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Obsidian Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-3xl bg-obsidian p-8 text-stone-brand shadow-darkGlow sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-stone-muted">
                06 — Start A Conversation
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold uppercase leading-[0.98] tracking-editorial text-stone-soft"
              >
                Let&apos;s Start Something Great.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-stone-brand/75">
                Share your requirements for websites, mobile apps, AI &amp; analytics, digital
                marketing, content production, college software or academic student projects.
              </p>

              <div className="mt-10 space-y-5 border-t border-stone-brand/15 pt-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-brand/20 bg-obsidian-elevated">
                    <Mail className="h-4 w-4 text-stone-brand" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-stone-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block text-sm font-medium text-stone-soft hover:underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-brand/20 bg-obsidian-elevated">
                    <Phone className="h-4 w-4 text-stone-brand" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-stone-muted">
                      Phone
                    </p>
                    <div className="mt-0.5 flex flex-col gap-0.5">
                      {SITE_CONFIG.contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="text-sm font-medium text-stone-soft hover:underline"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-brand/20 bg-obsidian-elevated">
                    <MapPin className="h-4 w-4 text-stone-brand" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-stone-muted">
                      Collaboration
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-stone-soft">
                      {SITE_CONFIG.contact.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-stone-brand/15 bg-obsidian-elevated/60 p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
                {SITE_CONFIG.officialSlogan}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-brand/70">
                {SITE_CONFIG.contact.responseNote}
              </p>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-obsidian/15 bg-stone-soft p-7 shadow-editorial sm:p-10 lg:col-span-7"
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
              {/* Honeypot hidden field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your name"
                    {...register('fullName')}
                    className={`mt-2 w-full rounded-xl border bg-stone-brand/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian-muted/65 transition-colors focus:bg-white/70 ${
                      errors.fullName ? 'border-obsidian ring-1 ring-obsidian' : 'border-obsidian/20 focus:border-obsidian'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-obsidian">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@domain.com"
                    {...register('email')}
                    className={`mt-2 w-full rounded-xl border bg-stone-brand/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian-muted/65 transition-colors focus:bg-white/70 ${
                      errors.email ? 'border-obsidian ring-1 ring-obsidian' : 'border-obsidian/20 focus:border-obsidian'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-obsidian">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="e.g. +91 6381586863"
                    {...register('phone')}
                    className={`mt-2 w-full rounded-xl border bg-stone-brand/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian-muted/65 transition-colors focus:bg-white/70 ${
                      errors.phone ? 'border-obsidian ring-1 ring-obsidian' : 'border-obsidian/20 focus:border-obsidian'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-obsidian">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="organization"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="organization"
                    type="text"
                    placeholder="Startup, business, or college"
                    {...register('organization')}
                    className="mt-2 w-full rounded-xl border border-obsidian/20 bg-stone-brand/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian-muted/65 transition-colors focus:border-obsidian focus:bg-white/70"
                  />
                  {errors.organization && (
                    <p className="mt-1.5 text-xs font-medium text-obsidian">
                      {errors.organization.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                  >
                    Service Required *
                  </label>
                  <select
                    id="service"
                    {...register('service')}
                    className="mt-2 w-full rounded-xl border border-obsidian/20 bg-stone-brand/60 px-4 py-3 text-sm text-obsidian transition-colors focus:border-obsidian focus:bg-white/70"
                  >
                    {CONTACT_SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs font-medium text-obsidian">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                  >
                    Project Budget (Optional)
                  </label>
                  <select
                    id="budget"
                    {...register('budget')}
                    className="mt-2 w-full rounded-xl border border-obsidian/20 bg-stone-brand/60 px-4 py-3 text-sm text-obsidian transition-colors focus:border-obsidian focus:bg-white/70"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                >
                  Project Description *
                </label>
                <textarea
                  id="description"
                  rows={5}
                  placeholder="Tell us about your idea, goals, timeline, or academic year requirements..."
                  {...register('description')}
                  className={`mt-2 w-full resize-y rounded-xl border bg-stone-brand/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian-muted/65 transition-colors focus:bg-white/70 ${
                    errors.description ? 'border-obsidian ring-1 ring-obsidian' : 'border-obsidian/20 focus:border-obsidian'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs font-medium text-obsidian">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Submission Status Banner */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                    feedback.type === 'success'
                      ? 'border-obsidian bg-obsidian text-stone-brand'
                      : 'border-obsidian bg-stone-deep text-obsidian'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-stone-brand" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-obsidian" />
                  )}
                  <div>
                    <p className="font-medium">{feedback.message}</p>
                    {feedback.referenceId && (
                      <p className="mt-1 text-xs opacity-75">
                        Reference ID: {feedback.referenceId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-obsidian px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-brand transition-all hover:bg-obsidian-elevated disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Enquiry</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
