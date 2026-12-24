import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          '.contact-info-card',
          { x: -32, y: 16 },
          {
            x: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              end: 'top 46%',
              scrub: 0.45,
            },
          }
        );

        gsap.fromTo(
          '.contact-form-card',
          { x: 32, y: 20 },
          {
            x: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              end: 'top 44%',
              scrub: 0.45,
            },
          }
        );
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          ['.contact-info-card', '.contact-form-card'],
          { y: 24 },
          {
            y: 0,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 92%',
              end: 'top 52%',
              scrub: 0.45,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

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
    if (preselectedNote) setValue('description', preselectedNote);
  }, [preselectedNote, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setFeedback(null);
    try {
      const response = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/contact`, {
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
        message: 'Could not connect to the NS Lab server right now. Please try again shortly.',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#222222] px-4 py-14 text-[#DBDAD7] sm:px-10 sm:py-24 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Dark Info Card */}
          <div className="contact-info-card flex flex-col justify-between rounded-2xl border border-[#DBDAD7]/15 bg-[#1B1B1B] p-6 will-change-transform sm:rounded-3xl sm:p-10 lg:col-span-5">
            <div>
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A29E] sm:text-xs sm:tracking-[0.24em]">
                Start A Conversation
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(1.95rem,4vw,3.3rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#F2F1EE] sm:leading-[0.96] sm:tracking-editorial"
              >
                Have An Idea?
                <br />
                <span className="text-[#DBDAD7]">Let&apos;s Build It.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#A3A29E]">
                Share your requirements for websites, mobile apps, AI &amp; analytics, digital
                marketing, content production, college software or academic student projects.
              </p>

              <div className="mt-10 space-y-5 border-t border-[#DBDAD7]/15 pt-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DBDAD7]/20 bg-[#292928]">
                    <Mail className="h-4 w-4 text-[#DBDAD7]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A29E]">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block break-all text-sm font-medium text-[#F2F1EE] hover:underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DBDAD7]/20 bg-[#292928]">
                    <Phone className="h-4 w-4 text-[#DBDAD7]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A29E]">Phone</p>
                    <div className="mt-0.5 flex flex-col gap-0.5">
                      {SITE_CONFIG.contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="text-sm font-medium text-[#F2F1EE] hover:underline"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DBDAD7]/20 bg-[#292928]">
                    <MapPin className="h-4 w-4 text-[#DBDAD7]" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A29E]">
                      Collaboration
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F2F1EE]">
                      {SITE_CONFIG.contact.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#DBDAD7]/15 bg-[#222222] p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F2F1EE]">
                {SITE_CONFIG.officialSlogan}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A3A29E]">
                {SITE_CONFIG.contact.responseNote}
              </p>
            </div>
          </div>

          {/* Right: Warm Stone (#DBDAD7) Signature Split Form Card */}
          <div className="contact-form-card rounded-2xl bg-[#DBDAD7] p-5 text-[#222222] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.6)] will-change-transform sm:rounded-3xl sm:p-10 lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 sm:space-y-6">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your name"
                    {...register('fullName')}
                    className={`mt-2 w-full rounded-xl border bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] placeholder:text-[#575652]/70 transition-colors focus:border-[#222222] focus:bg-white focus:outline-none ${
                      errors.fullName ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#222222]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#222222]">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@domain.com"
                    {...register('email')}
                    className={`mt-2 w-full rounded-xl border bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] placeholder:text-[#575652]/70 transition-colors focus:border-[#222222] focus:bg-white focus:outline-none ${
                      errors.email ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#222222]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#222222]">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="e.g. +91 6381586863"
                    {...register('phone')}
                    className={`mt-2 w-full rounded-xl border bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] placeholder:text-[#575652]/70 transition-colors focus:border-[#222222] focus:bg-white focus:outline-none ${
                      errors.phone ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#222222]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-[#222222]">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="organization" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                    Company / Organization
                  </label>
                  <input
                    id="organization"
                    type="text"
                    placeholder="Startup, business, or college"
                    {...register('organization')}
                    className="mt-2 w-full rounded-xl border border-[#222222]/20 bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] placeholder:text-[#575652]/70 transition-colors focus:border-[#222222] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                    Service Required *
                  </label>
                  <select
                    id="service"
                    {...register('service')}
                    className="mt-2 w-full rounded-xl border border-[#222222]/20 bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] transition-colors focus:border-[#222222] focus:bg-white focus:outline-none"
                  >
                    {CONTACT_SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service} className="bg-[#ECEBE8] text-[#222222]">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                    Project Budget (Optional)
                  </label>
                  <select
                    id="budget"
                    {...register('budget')}
                    className="mt-2 w-full rounded-xl border border-[#222222]/20 bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] transition-colors focus:border-[#222222] focus:bg-white focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#ECEBE8] text-[#222222]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#222222]">
                  Project Description *
                </label>
                <textarea
                  id="description"
                  rows={5}
                  placeholder="Tell us about your idea, goals, timeline, or academic year requirements..."
                  {...register('description')}
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#ECEBE8] px-4 py-3 text-sm text-[#222222] placeholder:text-[#575652]/70 transition-colors focus:border-[#222222] focus:bg-white focus:outline-none ${
                    errors.description ? 'border-[#222222] ring-1 ring-[#222222]' : 'border-[#222222]/20'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs font-medium text-[#222222]">{errors.description.message}</p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                    feedback.type === 'success'
                      ? 'border-[#222222] bg-[#222222] text-[#DBDAD7]'
                      : 'border-[#222222] bg-[#C4C3BF] text-[#222222]'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#DBDAD7]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#222222]" />
                  )}
                  <div>
                    <p className="font-medium">{feedback.message}</p>
                    {feedback.referenceId && (
                      <p className="mt-1 text-xs opacity-80">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#222222] px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#DBDAD7] transition-colors hover:bg-[#31312F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
          </div>
        </div>
      </div>
    </section>
  );
};
