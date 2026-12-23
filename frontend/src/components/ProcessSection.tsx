import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/process';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 68%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 72%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.process-step-card',
        { y: 38, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.12,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'bottom 18%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.process-header',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'bottom 18%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="arch-grid-light relative bg-stone-brand px-6 py-24 text-obsidian sm:px-10 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="process-header grid grid-cols-1 items-end gap-8 border-b border-obsidian/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-obsidian-muted">
              05 — How We Work
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold uppercase leading-[0.98] tracking-editorial text-obsidian"
            >
              From Idea To Execution.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-obsidian-muted lg:col-span-5 lg:justify-self-end">
            A clear, collaborative four-phase engineering process designed to remove guesswork and
            deliver dependable digital outcomes.
          </p>
        </div>

        {/* Desktop horizontal animated connecting line */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[26px] hidden h-[2px] bg-obsidian/15 lg:block"
          >
            <div
              ref={progressLineRef}
              className="h-full w-full origin-left bg-obsidian"
            />
          </div>

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[25px] top-4 w-[2px] bg-obsidian/15 lg:hidden"
          >
            <div
              ref={mobileLineRef}
              className="h-full w-full origin-top bg-obsidian"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="process-step-card relative flex gap-6 lg:flex-col lg:gap-8"
              >
                {/* Node Circle */}
                <div className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-obsidian bg-stone-brand font-display text-sm font-bold text-obsidian shadow-sm">
                  {step.number}
                </div>

                {/* Step Card */}
                <div className="flex-1 rounded-2xl border border-obsidian/15 bg-stone-soft p-6 transition-all duration-300 hover:border-obsidian hover:shadow-editorial sm:p-7">
                  <p className="font-display text-2xl font-bold uppercase tracking-tight text-obsidian">
                    {step.phase}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-obsidian">
                    {step.description}
                  </p>
                  <p className="mt-3 border-t border-obsidian/10 pt-3 text-xs leading-relaxed text-obsidian-muted">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
