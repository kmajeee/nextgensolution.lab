import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  'Software Engineering',
  'Mobile Applications',
  'AI & Business Analytics',
  'Digital Marketing',
  'Social Media Management',
  'Creative & Content Studio',
  'College Management Software',
  'Academic Projects — All Years',
  'Innovation Has No Limits.',
];

export const CapabilitiesMarquee: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const shiftRef = useRef<HTMLDivElement>(null);
  const repeated = [...ITEMS, ...ITEMS];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapperRef.current || !shiftRef.current) return;

    const ctx = gsap.context(() => {
      // Bold scroll-coupled lateral drive + velocity skew gives tactile movie-strip momentum
      const skewTo = gsap.quickTo(shiftRef.current, 'skewX', {
        duration: 0.35,
        ease: 'power3.out',
      });

      gsap.fromTo(
        shiftRef.current,
        { xPercent: 4 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.3,
            onUpdate: (self) => {
              const clamped = gsap.utils.clamp(-4, 4, self.getVelocity() * 0.0018);
              skewTo(clamped);
            },
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative overflow-hidden border-y border-white/10 bg-[#1B1B1B] py-4"
      aria-label="NS Lab Core Capabilities"
    >
      <div ref={shiftRef} className="will-change-transform">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-xs font-medium uppercase tracking-[0.26em] text-white/90 sm:text-sm">
                {item}
              </span>
              <span
                className="h-1.5 w-1.5 rotate-45 bg-[#DBDAD7] shadow-[0_0_8px_#DBDAD7]"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
