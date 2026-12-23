import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MagneticButton } from './MagneticButton';

interface FinalCTAProps {
  onNavigate: (sectionId: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ringScaleOuter = useTransform(scrollYProgress, [0, 1], [0.85, prefersReduced ? 1 : 1.18]);
  const ringScaleInner = useTransform(scrollYProgress, [0, 1], [0.9, prefersReduced ? 1 : 1.1]);
  const logoCardY = useTransform(scrollYProgress, [0, 1], [prefersReduced ? 0 : 32, prefersReduced ? 0 : -32]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="relative overflow-hidden border-y border-stone-brand/15 bg-obsidian px-6 py-24 text-stone-brand sm:px-10 md:px-14 lg:px-16 lg:py-32"
    >
      {/* Subtle architectural concentric background */}
      <motion.div
        style={{ scale: ringScaleOuter }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full border border-stone-brand/10 will-change-transform"
      />
      <motion.div
        style={{ scale: ringScaleInner }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-stone-brand/15 will-change-transform"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-stone-brand/25 px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-brand"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-stone-brand" />
              {SITE_CONFIG.officialSlogan}
            </motion.p>

            <motion.h2
              id="cta-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-editorial text-stone-soft"
            >
              Have An Idea?
              <br />
              <span className="text-stone-muted">Let&apos;s Build It.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ delay: 0.12, duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-stone-brand/80 sm:text-lg"
            >
              Whether you&apos;re a startup, business, entrepreneur or educational institution,
              let&apos;s create something meaningful together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ delay: 0.22, duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 rounded-full bg-stone-brand px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-stone-soft"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <MagneticButton
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-stone-brand/30 px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-brand transition-colors hover:bg-stone-brand/10"
              >
                <Mail className="h-4 w-4" />
                <span>Contact NS Lab</span>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            style={{ y: logoCardY }}
            className="hidden justify-end will-change-transform lg:col-span-4 lg:flex"
          >
            <div className="flex flex-col items-center rounded-3xl border border-stone-brand/15 bg-obsidian-deep/80 p-10 backdrop-blur-sm">
              <img
                src="/assets/nslab-lockup-light.png"
                alt="NS' Lab"
                className="h-auto w-52 select-none"
              />
              <p className="mt-6 text-center text-[11px] uppercase tracking-[0.24em] text-stone-muted">
                {SITE_CONFIG.closingMessage}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
