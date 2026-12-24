import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CORE_VALUES } from '../data/process';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Scrubbed vertical mask reveal on headline lines (full solid contrast)
      gsap.fromTo(
        '.about-line',
        { yPercent: 100 },
        {
          yPercent: 0,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-top',
            start: 'top 90%',
            end: 'top 52%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.about-para',
        { y: 22, opacity: 0.72 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-top',
            start: 'top 90%',
            end: 'top 56%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.about-value-card',
        { y: 30, scale: 0.96 },
        {
          y: 0,
          scale: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-values-grid',
            start: 'top 94%',
            end: 'top 62%',
            scrub: 0.45,
          },
        }
      );

      // Subtle architectural grid & watermark parallax drift on desktop
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          '.about-grid-bg',
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
        gsap.fromTo(
          '.about-watermark',
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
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

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#DBDAD7] px-5 py-14 text-[#222222] sm:px-10 sm:py-24 md:px-14 lg:px-16 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="about-grid-bg pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(34,34,34,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,34,34,0.05)_1px,transparent_1px)] bg-[size:72px_72px] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="about-watermark pointer-events-none absolute -bottom-8 left-0 right-0 select-none overflow-hidden whitespace-nowrap font-display text-[clamp(4.5rem,16vw,15rem)] font-bold uppercase leading-none tracking-[-0.055em] text-[#222222]/[0.045] will-change-transform"
      >
        NS&apos; LAB
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Editorial Split */}
        <div className="about-top grid grid-cols-1 items-end gap-6 border-b border-[#222222]/15 pb-9 sm:gap-10 sm:pb-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#575652] sm:text-xs sm:tracking-[0.24em]">
              About NS Lab
            </p>

            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(2rem,5vw,4.4rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#222222] sm:leading-[0.95] sm:tracking-editorial"
            >
              <span className="block overflow-hidden py-0.5">
                <span className="about-line block will-change-transform">Small Team.</span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span className="about-line block will-change-transform">Big Ideas.</span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span className="about-line block text-[#575652] will-change-transform">
                  Real Impact.
                </span>
              </span>
            </h2>
          </div>

          <div className="space-y-4 text-[15px] leading-[1.65] text-[#575652] sm:space-y-5 sm:text-[17px] lg:col-span-6">
            <p className="about-para will-change-transform">
              NS Lab is an emerging technology and digital innovation studio built around a simple
              belief: every great idea deserves the right technology to become reality.
            </p>
            <p className="about-para will-change-transform">
              We combine software engineering, artificial intelligence, business intelligence and
              creative thinking to develop solutions that help businesses and institutions move
              forward.
            </p>
            <p className="about-para will-change-transform">
              From developing digital products to strengthening business presence through creative
              and analytical solutions, our mission is to make technology accessible, useful and
              impactful.
            </p>
          </div>
        </div>

        {/* Compact 2x2 Grid on Mobile, 4-Column Row on Desktop */}
        <div className="about-values-grid mt-8 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {CORE_VALUES.map((val) => (
            <div
              key={val.title}
              className="about-value-card group rounded-2xl border border-[#222222]/15 bg-[#ECEBE8] p-4 text-[#222222] transition-all duration-300 will-change-transform hover:-translate-y-1 hover:bg-[#222222] hover:text-[#DBDAD7] hover:shadow-[0_24px_50px_-20px_rgba(34,34,34,0.45)] sm:rounded-3xl sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide sm:text-lg">
                  {val.title}
                </h3>
                <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-[#575652] transition-colors group-hover:text-[#A3A29E] sm:text-[11px]">
                  {val.index}
                </span>
              </div>
              <p className="mt-2 text-xs leading-snug text-[#575652] transition-colors group-hover:text-[#DBDAD7]/80 sm:mt-3 sm:leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
