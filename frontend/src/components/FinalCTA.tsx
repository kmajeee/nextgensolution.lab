import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  onNavigate: (sectionId: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Ambient concentric rings scale smoothly across the whole section
      gsap.fromTo(
        '.cta-ring-outer',
        { scale: 0.76, opacity: 0.45 },
        {
          scale: 1.12,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'bottom 20%',
            scrub: 0.5,
          },
        }
      );
      gsap.fromTo(
        '.cta-ring-inner',
        { scale: 1.16, opacity: 0.45 },
        {
          scale: 0.94,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'bottom 20%',
            scrub: 0.5,
          },
        }
      );

      // Headline, copy & CTAs stay razor-sharp at full opacity while gliding smoothly with scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          end: 'top 38%',
          scrub: 0.45,
        },
      });

      tl.fromTo('.cta-word-top', { y: 32 }, { y: -8, duration: 0.6, ease: 'none' }, 0)
        .fromTo('.cta-word-bottom', { y: 40, scale: 0.92 }, { y: 0, scale: 1, duration: 0.65, ease: 'none' }, 0.08)
        .fromTo('.cta-sub', { y: 24 }, { y: 0, duration: 0.5, ease: 'none' }, 0.16)
        .fromTo('.cta-actions', { y: 22 }, { y: 0, duration: 0.5, ease: 'none' }, 0.22);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="relative flex items-center justify-center overflow-hidden bg-[#DBDAD7] px-5 py-16 text-center text-[#222222] sm:min-h-[68vh] sm:px-10 sm:py-24 md:px-14 lg:min-h-[78vh] lg:px-16 lg:py-28"
    >
      {/* Subtle architectural concentric rings */}
      <div
        aria-hidden="true"
        className="cta-ring-outer pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#222222]/10 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="cta-ring-inner pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#222222]/15 will-change-transform"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#222222]/20 bg-[#ECEBE8] px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-[#222222]">
          Final Statement
        </p>

        <h2
          id="cta-heading"
          className="mt-6 font-display text-[clamp(2.2rem,8vw,6.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-[#222222] sm:mt-7 sm:leading-[0.9] sm:tracking-editorial"
        >
          <span className="cta-word-top block will-change-transform">Innovation</span>
          <span className="cta-word-bottom block text-[#575652] will-change-transform">
            Has No Limits.
          </span>
        </h2>

        <p className="cta-sub mt-5 max-w-xl text-[14.5px] leading-relaxed text-[#575652] will-change-transform sm:mt-7 sm:text-lg">
          {SITE_CONFIG.closingMessage} Whether you&apos;re a startup, business, entrepreneur or
          educational institution, let&apos;s build something extraordinary together.
        </p>

        <div className="cta-actions mt-10 flex flex-wrap items-center justify-center gap-4 will-change-transform">
          <MagneticButton
            onClick={() => onNavigate('contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-[#222222] px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#DBDAD7] shadow-[0_18px_40px_-16px_rgba(34,34,34,0.45)] transition-colors hover:bg-[#31312F]"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
          <MagneticButton
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 rounded-full border border-[#222222]/30 bg-transparent px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#222222] transition-colors hover:bg-[#222222] hover:text-[#DBDAD7]"
          >
            <Mail className="h-4 w-4" />
            <span>Contact NS Lab</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
