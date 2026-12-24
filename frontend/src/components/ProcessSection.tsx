import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/process';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Crisp full-contrast header slide
      gsap.fromTo(
        '.process-header',
        { y: 24 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.process-header',
            start: 'top 94%',
            end: 'top 60%',
            scrub: 0.45,
          },
        }
      );

      // Single unified scrubbed timeline locks nodes, connecting segments, and cards in exact sync
      const steps = gsap.utils.toArray<HTMLElement>('.process-step');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.process-track',
          start: 'top 80%',
          end: 'bottom 58%',
          scrub: 0.4,
        },
      });

      steps.forEach((step, idx) => {
        const node = step.querySelector<HTMLElement>('.process-node');
        const body = step.querySelector<HTMLElement>('.process-card-body');
        const segDesktop = step.querySelector<HTMLElement>('.process-seg-desktop');
        const segMobile = step.querySelector<HTMLElement>('.process-seg-mobile');
        const startAt = idx * 0.28;

        // 1. Activate numbered node cleanly on its fixed axis (ZERO y shift so line stays dead-center!)
        if (node) {
          tl.fromTo(
            node,
            {
              scale: 0.92,
              backgroundColor: '#222222',
              color: '#FFFFFF',
              borderColor: 'rgba(219,218,215,0.35)',
              boxShadow: '0 0 0 0px rgba(219,218,215,0)',
            },
            {
              scale: 1.06,
              backgroundColor: '#DBDAD7',
              color: '#222222',
              borderColor: '#FFFFFF',
              boxShadow: '0 0 26px 2px rgba(219,218,215,0.48), 0 0 0 5px rgba(219,218,215,0.12)',
              duration: 0.16,
              ease: 'none',
            },
            startAt
          );
        }

        // 2. Slide only the card body below — nodes stay strictly aligned along the rail!
        if (body) {
          tl.fromTo(
            body,
            { y: 26, scale: 0.97 },
            { y: 0, scale: 1, duration: 0.24, ease: 'none' },
            startAt
          );
        }

        // 3. Draw the exact connector segment from this node to the next node
        if (segDesktop) {
          tl.fromTo(
            segDesktop,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.22, ease: 'none' },
            startAt + 0.08
          );
        }
        if (segMobile) {
          tl.fromTo(
            segMobile,
            { scaleY: 0 },
            { scaleY: 1, duration: 0.22, ease: 'none' },
            startAt + 0.08
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="cosmic-grid relative overflow-hidden bg-[#1B1B1B] px-5 py-14 text-white sm:px-10 sm:py-24 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="process-header grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-12 will-change-transform lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DBDAD7] sm:text-xs sm:tracking-[0.24em]">
              Execution Pipeline
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-[clamp(1.95rem,4.8vw,4.1rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-white sm:leading-[0.96] sm:tracking-editorial"
            >
              From Idea To <span className="text-gradient-ns">Execution.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#A3A29E] lg:col-span-5 lg:justify-self-end">
            A clear, collaborative four-stage engineering process — scroll to drive the pipeline
            forward and back.
          </p>
        </div>

        <div className="process-track relative mt-12 sm:mt-16">
          <div className="grid grid-cols-1 gap-4 sm:gap-8 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((step, idx) => {
              const isLast = idx === PROCESS_STEPS.length - 1;
              return (
                <div
                  key={step.number}
                  className="process-step relative flex gap-4 lg:flex-col lg:gap-8"
                >
                  {/* Desktop exact node-to-node rail segment (stops precisely at next node center, never crosses 04!) */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[52px] right-[-28px] top-[25px] z-0 hidden h-[2px] bg-white/12 lg:block"
                    >
                      <div className="process-seg-desktop h-full w-full origin-left bg-[#DBDAD7] shadow-[0_0_12px_rgba(219,218,215,0.45)] will-change-transform" />
                    </div>
                  )}

                  {/* Mobile exact node-to-node vertical segment */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[-16px] left-[21px] top-[44px] z-0 w-[2px] bg-white/12 sm:bottom-[-32px] sm:left-[25px] sm:top-[52px] lg:hidden"
                    >
                      <div className="process-seg-mobile h-full w-full origin-top bg-[#DBDAD7] will-change-transform" />
                    </div>
                  )}

                  {/* Fixed-axis numbered node (never shifts vertically off the rail!) */}
                  <div className="process-node relative z-10 flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#DBDAD7]/35 bg-[#222222] font-display text-xs font-bold text-white will-change-transform sm:h-[52px] sm:w-[52px] sm:text-sm">
                    {step.number}
                  </div>

                  {/* Animated card body underneath */}
                  <div className="process-card-body pin-card flex-1 rounded-2xl p-4 will-change-transform sm:rounded-3xl sm:p-7">
                    <p className="font-display text-lg font-bold uppercase tracking-tight text-white sm:text-2xl">
                      {step.phase}
                    </p>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-white/90 sm:mt-3 sm:text-sm">
                      {step.description}
                    </p>
                    <p className="mt-2 hidden border-t border-white/10 pt-2.5 text-xs leading-relaxed text-[#A3A29E] sm:mt-3 sm:block sm:pt-3">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
