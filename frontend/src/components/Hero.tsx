import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  ready: boolean;
}

const headlineLines = [
  "WE DON'T JUST",
  'BUILD DIGITAL.',
  "WE BUILD",
  "WHAT'S NEXT.",
];

export const Hero: React.FC<HeroProps> = ({ onNavigate, ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const lockupY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -60]);
  const lockupScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.9]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero"
      className="relative min-h-[100svh] w-full overflow-hidden"
    >
      {/* Signature 50/50 Brand Split Surface (#DBDAD7 | #222222) */}
      <div className="grid min-h-[100svh] grid-cols-1 lg:grid-cols-2">
        {/* LEFT: Warm Stone (#DBDAD7) Editorial Typography Column */}
        <div className="arch-grid-light relative flex flex-col justify-between bg-stone-brand px-6 pb-16 pt-28 text-obsidian sm:px-10 md:px-14 lg:px-16 xl:px-20 lg:pb-12 lg:pt-32">
          {/* Top metadata eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-stone-soft/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian">
              <span className="h-1.5 w-1.5 rounded-full bg-obsidian" />
              {SITE_CONFIG.officialSlogan}
            </span>
          </motion.div>

          {/* Main Display Heading & Description */}
          <div className="my-10 lg:my-0">
            <h1 className="font-display text-[clamp(2.55rem,5.4vw,5.1rem)] font-bold uppercase leading-[0.95] tracking-editorial text-obsidian">
              {headlineLines.map((line, idx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: '108%' }}
                    animate={ready ? { y: '0%' } : { y: '108%' }}
                    transition={{
                      delay: 0.08 + idx * 0.08,
                      duration: 0.72,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {idx >= 2 ? (
                      <span className="relative inline-block">
                        {line}
                        {idx === 3 && (
                          <span
                            aria-hidden="true"
                            className="mt-1 block h-[4px] w-full bg-obsidian"
                          />
                        )}
                      </span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ delay: 0.42, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-obsidian-muted sm:text-[17px]"
            >
              From intelligent software and mobile applications to business analytics, digital
              marketing and creative experiences, NS Lab transforms ambitious ideas into impactful
              solutions.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ delay: 0.54, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onNavigate('services')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-brand shadow-editorial transition-colors hover:bg-obsidian-elevated"
              >
                <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                <span>Explore Our Services</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 rounded-full border border-obsidian/30 bg-transparent px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-obsidian hover:text-stone-brand"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Bottom Strip (static, no scroll animation) */}
          <div className="flex items-end justify-between border-t border-obsidian/15 pt-5 text-xs text-obsidian-muted">
            <div className="space-y-1">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian">
                {SITE_CONFIG.closingMessage}
              </p>
              <p>{SITE_CONFIG.logoTagline}</p>
            </div>
            <img
              src="/assets/nslab-gears-dark.png"
              alt=""
              aria-hidden="true"
              className="h-9 w-9 object-contain opacity-80 animate-spin-slow"
            />
          </div>
        </div>

        {/* RIGHT: Obsidian (#222222) Interactive 3D & Official Logo Lockup Column */}
        <div className="arch-grid-dark relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden bg-obsidian px-6 py-20 text-stone-brand sm:min-h-[540px] lg:min-h-screen lg:px-14">
          {/* Interactive Three.js wireframe + particle field */}
          <HeroCanvas />

          {/* Subtle vignette / spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(219,218,215,0.09)_0%,rgba(34,34,34,0.18)_52%,rgba(22,22,22,0.72)_100%)]"
          />

          {/* Subtle floating corner architectural indices */}
          <div className="pointer-events-none absolute left-6 top-6 hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.26em] text-stone-muted lg:flex lg:left-10 lg:top-28">
            <span className="h-[1px] w-8 bg-stone-brand/30" />
            <span>Digital Innovation Studio</span>
          </div>
          <div className="pointer-events-none absolute bottom-10 right-6 hidden text-right text-[10px] font-medium uppercase tracking-[0.26em] text-stone-muted lg:block lg:right-10">
            <p>Web · Mobile · AI · Growth</p>
            <p className="mt-1 text-stone-brand/70">EdTech &amp; Academic R&amp;D</p>
          </div>

          {/* Centerpiece: Official Uploaded NS' Lab Lockup */}
          <motion.div
            style={{ y: lockupY, scale: lockupScale }}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 20 }}
            transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center will-change-transform"
          >
            <div className="relative rounded-2xl border border-stone-brand/15 bg-obsidian/55 p-8 backdrop-blur-md shadow-darkGlow sm:p-11">
              <img
                src="/assets/nslab-lockup-light.png"
                alt="NS' Lab — Innovation Has No Limits."
                className="h-auto w-[220px] select-none sm:w-[270px] lg:w-[295px]"
              />
              {/* Corner registration ticks */}
              <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-stone-brand/45" />
              <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-stone-brand/45" />
              <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-stone-brand/45" />
              <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-stone-brand/45" />
            </div>

            {/* Compact discipline pills under lockup */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {['Software', 'Mobile', 'AI & Data', 'Marketing', 'Content', 'Academic'].map(
                (label) => (
                  <span
                    key={label}
                    className="rounded-full border border-stone-brand/20 bg-obsidian/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-stone-brand/85 backdrop-blur-sm"
                  >
                    {label}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator centered along the split seam */}
      <motion.button
        type="button"
        onClick={() => onNavigate('services')}
        initial={{ opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        aria-label="Scroll to services"
        className="group absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-full border border-stone-brand/25 bg-obsidian px-3.5 py-3 text-stone-brand shadow-darkGlow transition-transform duration-300 hover:scale-105 lg:flex"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
};
