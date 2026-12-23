import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CORE_VALUES } from '../data/process';
import { SITE_CONFIG } from '../config/site';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 90]);
  const cardY = useTransform(scrollYProgress, [0, 1], [prefersReduced ? 0 : 36, prefersReduced ? 0 : -36]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="arch-grid-dark relative overflow-hidden bg-obsidian px-6 py-24 text-stone-brand sm:px-10 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ duration: 0.5 }}
              className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-stone-muted"
            >
              02 — About NS Lab
            </motion.p>

            <motion.h2
              id="about-heading"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[clamp(2.2rem,4.8vw,4.15rem)] font-bold uppercase leading-[0.98] tracking-editorial text-stone-soft"
            >
              Small Team.
              <br />
              Big Ideas.
              <br />
              <span className="text-stone-muted">Real Impact.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.14 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-stone-brand/80 sm:text-[17px]"
            >
              <p>
                NS Lab is an emerging technology and digital innovation startup built around a
                simple belief: every great idea deserves the right technology to become reality.
              </p>
              <p>
                We combine software engineering, artificial intelligence, business intelligence and
                creative thinking to develop solutions that help businesses and institutions move
                forward.
              </p>
              <p>
                From developing digital products to strengthening business presence through creative
                and analytical solutions, our goal is to make technology more accessible, useful and
                impactful.
              </p>
            </motion.div>

            {/* Core Values Grid */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CORE_VALUES.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.14 }}
                  transition={{ delay: idx * 0.08, duration: 0.55 }}
                  className="group rounded-2xl border border-stone-brand/15 bg-obsidian-elevated/50 p-5 transition-colors duration-300 hover:border-stone-brand/45 hover:bg-obsidian-elevated"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-stone-soft">
                      {val.title}
                    </h3>
                    <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-stone-muted">
                      {val.index}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-stone-brand/70">
                    {val.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Connected Geometric Architecture Diagram + Brand Emblem */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="will-change-transform lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-stone-brand/15 bg-obsidian-deep p-8 sm:p-10">
              {/* Connected SVG constellation diagram + dead-center official mark */}
              <div className="relative mx-auto w-full max-w-[340px]">
                <motion.svg
                  style={{ rotate: orbitRotate }}
                  viewBox="0 0 360 360"
                  className="block h-auto w-full will-change-transform"
                  aria-hidden="true"
                >
                  {/* Rotating geometric rings */}
                  <g className="origin-center animate-spin-slow">
                    <circle
                      cx="180"
                      cy="180"
                      r="142"
                      fill="none"
                      stroke="#DBDAD7"
                      strokeOpacity="0.18"
                      strokeWidth="1"
                      strokeDasharray="6 8"
                    />
                  </g>
                  <g className="origin-center animate-spin-slow-reverse">
                    <circle
                      cx="180"
                      cy="180"
                      r="102"
                      fill="none"
                      stroke="#DBDAD7"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Connecting axis lines */}
                  <line x1="180" y1="38" x2="180" y2="322" stroke="#DBDAD7" strokeOpacity="0.14" />
                  <line x1="38" y1="180" x2="322" y2="180" stroke="#DBDAD7" strokeOpacity="0.14" />
                  <line x1="78" y1="78" x2="282" y2="282" stroke="#DBDAD7" strokeOpacity="0.1" />
                  <line x1="282" y1="78" x2="78" y2="282" stroke="#DBDAD7" strokeOpacity="0.1" />

                  {/* Corner value nodes */}
                  {[
                    { x: 180, y: 38, label: 'INNOVATION' },
                    { x: 322, y: 180, label: 'ENGINEERING' },
                    { x: 180, y: 322, label: 'CREATIVITY' },
                    { x: 38, y: 180, label: 'GROWTH' },
                  ].map((node) => (
                    <g key={node.label}>
                      <circle cx={node.x} cy={node.y} r="7" fill="#DBDAD7" />
                      <circle cx={node.x} cy={node.y} r="13" fill="none" stroke="#DBDAD7" strokeOpacity="0.3" />
                    </g>
                  ))}
                </motion.svg>

                {/* Center official mark overlaid strictly on the SVG center (180, 180) */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-brand/20 bg-obsidian/90 p-5 backdrop-blur-md">
                    <img
                      src="/assets/nslab-mark-light.png"
                      alt="NS' Lab mark"
                      className="h-14 w-auto object-contain sm:h-16"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-brand/15 pt-5 text-[11px] uppercase tracking-[0.22em] text-stone-muted">
                <span>{SITE_CONFIG.officialSlogan}</span>
                <img
                  src="/assets/nslab-gears-light.png"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 opacity-75 animate-spin-slow"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
