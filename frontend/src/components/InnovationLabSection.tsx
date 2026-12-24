import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const InnovationLabSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle non-pinned scrub choreography: editorial text + glass layers move at distinct depths
      gsap.fromTo(
        '.lab-copy',
        { y: 52 },
        {
          y: -18,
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
        '.lab-stage',
        { scale: 0.86, y: 56 },
        {
          scale: 1.04,
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.lab-glass-back',
        { rotate: -18, x: -28, y: 28 },
        {
          rotate: 28,
          x: 28,
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.lab-glass-front',
        { rotate: 14, x: 24, y: -22 },
        {
          rotate: -22,
          x: -24,
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.lab-ring-outer',
        { rotate: 0 },
        {
          rotate: 145,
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
        '.lab-ring-inner',
        { rotate: 0 },
        {
          rotate: -165,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="The Innovation Laboratory"
      className="cosmic-grid relative flex w-full items-center justify-center overflow-hidden bg-[#1B1B1B] px-5 py-14 text-white sm:px-10 sm:py-24 md:px-14 lg:min-h-[85vh] lg:px-16 lg:py-32"
    >
      {/* Dramatic ambient monochrome glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(circle,rgba(219,218,215,0.12),rgba(219,218,215,0.08)_45%,transparent_72%)] blur-3xl lg:left-[68%]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
        {/* Left: Editorial statement */}
        <div className="lab-copy will-change-transform lg:col-span-6">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DBDAD7] sm:text-xs sm:tracking-[0.24em]">
            The Innovation Laboratory
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.95rem,5.2vw,4.7rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-white sm:leading-[0.95] sm:tracking-editorial">
            Ideas Are
            <br />
            Everywhere.
            <br />
            <span className="text-gradient-ns">We Make Them Real.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#A3A29E]">
            Inside the NS Lab chamber, raw ambition, intelligent engineering and creative craft
            converge into products built to stand apart.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-xs text-[#A3A29E]">
            {['Engineering Precision', 'AI Intelligence', 'Creative Craft'].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#292928]/80 px-4 py-2 backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#DBDAD7]" />
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Layered 3D Glass Chamber with Scroll Depth + Mouse Tilt */}
        <div
          className="lab-stage relative flex h-[280px] w-full items-center justify-center will-change-transform sm:h-[440px] lg:col-span-6 lg:h-[540px]"
          style={{ perspective: '1200px' }}
        >
          <div
            className="relative flex h-[260px] w-[260px] items-center justify-center transition-transform duration-300 ease-out sm:h-[400px] sm:w-[400px]"
            style={{
              transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Outer Orbital Precision Ring (scroll-driven rotation wrapper) */}
            <div aria-hidden="true" className="lab-ring-outer pointer-events-none absolute inset-0 will-change-transform">
              <div className="h-full w-full animate-spin-slow rounded-full border border-dashed border-[#DBDAD7]/45">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#DBDAD7] shadow-[0_0_14px_#DBDAD7]" />
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#DBDAD7] shadow-[0_0_14px_#DBDAD7]" />
              </div>
            </div>

            {/* Inner Orbital Precision Ring (scroll-driven counter-rotation wrapper) */}
            <div aria-hidden="true" className="lab-ring-inner pointer-events-none absolute inset-8 will-change-transform">
              <div className="h-full w-full animate-spin-slow-reverse rounded-full border border-[#DBDAD7]/30">
                <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_#FFFFFF]" />
              </div>
            </div>

            {/* Back Rotated Frosted Glass Layer */}
            <div
              aria-hidden="true"
              className="lab-glass-back pointer-events-none absolute h-[195px] w-[195px] rounded-[2rem] border border-[#DBDAD7]/40 bg-gradient-to-br from-[#DBDAD7]/12 via-transparent to-[#DBDAD7]/6 backdrop-blur-sm will-change-transform sm:h-[290px] sm:w-[290px] sm:rounded-[2.5rem]"
              style={{ transform: 'translateZ(-40px)' }}
            />

            {/* Core Chamber with Official NS' Lab Lockup */}
            <div
              className="relative z-20 flex h-[185px] w-[185px] flex-col items-center justify-center rounded-[1.8rem] border border-white/20 bg-gradient-to-br from-[#2A2A29]/95 via-[#1B1B1B]/95 to-[#222222]/95 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85),0_0_38px_-10px_rgba(219,218,215,0.24),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl sm:h-[280px] sm:w-[280px] sm:rounded-[2.2rem] sm:p-10"
              style={{ transform: 'translateZ(20px)' }}
            >
              <span className="absolute left-3.5 top-3.5 h-3 w-3 border-l-2 border-t-2 border-[#DBDAD7]/80 sm:left-4 sm:top-4 sm:h-3.5 sm:w-3.5" />
              <span className="absolute right-3.5 top-3.5 h-3 w-3 border-r-2 border-t-2 border-[#DBDAD7]/80 sm:right-4 sm:top-4 sm:h-3.5 sm:w-3.5" />
              <span className="absolute bottom-3.5 left-3.5 h-3 w-3 border-b-2 border-l-2 border-[#DBDAD7]/80 sm:bottom-4 sm:left-4 sm:h-3.5 sm:w-3.5" />
              <span className="absolute bottom-3.5 right-3.5 h-3 w-3 border-b-2 border-r-2 border-[#DBDAD7]/80 sm:bottom-4 sm:right-4 sm:h-3.5 sm:w-3.5" />

              <img
                src="/assets/nslab-lockup-white.png"
                alt="NS' Lab — Innovation Has No Limits."
                className="h-auto w-[125px] select-none sm:w-[190px]"
              />
            </div>

            {/* Front Floating Glass Highlight Frame */}
            <div
              aria-hidden="true"
              className="lab-glass-front pointer-events-none absolute z-30 h-[200px] w-[200px] rounded-[2rem] border border-white/15 bg-gradient-to-tr from-transparent via-white/[0.04] to-[#DBDAD7]/6 will-change-transform sm:h-[302px] sm:w-[302px] sm:rounded-[2.6rem]"
              style={{ transform: 'translateZ(55px)' }}
            />

            {/* Floating mini gears accent */}
            <img
              src="/assets/nslab-gears-white.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 -right-1 z-30 h-11 w-11 opacity-75 animate-spin-slow sm:h-12 sm:w-12"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
