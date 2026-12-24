import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/process';

gsap.registerPlugin(ScrollTrigger);

const icons = [Lightbulb, Layers, Target, TrendingUp];

export const WhyChooseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-divider-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.why-header',
            start: 'top 88%',
            end: 'top 52%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.why-header',
        { y: 24 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.why-header',
            start: 'top 94%',
            end: 'top 62%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.why-card',
        { y: 32, scale: 0.96 },
        {
          y: 0,
          scale: 1,
          stagger: 0.07,
          ease: 'none',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 94%',
            end: 'top 60%',
            scrub: 0.45,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-heading"
      className="bg-[#1B1B1B] px-5 py-14 text-white sm:px-10 sm:py-24 md:px-14 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="why-header relative flex flex-col justify-between gap-6 pb-10 will-change-transform sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DBDAD7] sm:text-xs sm:tracking-[0.24em]">
              Principles
            </p>
            <h2
              id="why-heading"
              className="mt-3 font-display text-[clamp(1.95rem,4.8vw,3.9rem)] font-bold uppercase leading-[1] tracking-[-0.035em] text-white sm:leading-[0.98] sm:tracking-editorial"
            >
              Why <span className="text-gradient-ns">NS Lab?</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A29E]">
            Built as a focused, multidisciplinary partner for ambitious products, brand presence and
            academic innovation.
          </p>
          {/* Animated scrubbed divider line */}
          <div
            aria-hidden="true"
            className="why-divider-line absolute bottom-0 left-0 right-0 h-px origin-left bg-white/15"
          />
        </div>

        <div className="why-grid mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={item.number}
                className="why-card pin-card group flex flex-col justify-between rounded-2xl p-4 will-change-transform hover:-translate-y-1 sm:rounded-3xl sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[11px] font-semibold tracking-[0.22em] text-[#DBDAD7] sm:text-xs">
                    {item.number}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#1B1B1B] text-white transition-colors group-hover:border-[#DBDAD7]/50 group-hover:text-[#DBDAD7] sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.7} />
                  </div>
                </div>

                <div className="mt-6 sm:mt-12">
                  <h3 className="font-display text-sm font-bold uppercase leading-snug tracking-tight text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-snug text-[#A3A29E] sm:mt-3 sm:text-sm sm:leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
