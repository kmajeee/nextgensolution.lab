import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  ready: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC<HeroProps> = ({ onNavigate, ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const [parallax, setParallax] = useState({ px: 0, py: 0 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReduced) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // Autoplay may be blocked by strict browser settings; poster remains visible
    });
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setParallax({
      px: (nx - 0.5) * 16,
      py: (ny - 0.5) * 12,
    });
  };

  const handleMouseLeave = () => setParallax({ px: 0, py: 0 });

  // Reversible GSAP ScrollTrigger scrub choreography tied directly to scroll progress
  useEffect(() => {
    if (!sectionRef.current || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-wave-bg', {
        scale: 1.09,
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });

      gsap.fromTo(
        '.hero-watermark',
        { xPercent: 0 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        }
      );

      if (copyRef.current) {
        gsap.to(copyRef.current, {
          y: -60,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '8% top',
            end: '74% top',
            scrub: 0.4,
          },
        });
      }

      if (bottomRef.current) {
        gsap.to(bottomRef.current, {
          y: -18,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '6% top',
            end: '48% top',
            scrub: 0.4,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="NS Lab Home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#181818] px-4 pb-5 pt-24 text-white sm:px-10 sm:pb-8 sm:pt-28 md:px-14 lg:px-16"
    >
      {/* Hero Background Video: upper stage on mobile (zero overlap with bottom text), full-bleed on desktop */}
      <div
        aria-hidden="true"
        className="hero-wave-bg pointer-events-none absolute inset-x-0 top-10 h-[54svh] will-change-transform sm:inset-[-3%] sm:h-auto"
      >
        <div
          className="h-full w-full overflow-hidden transition-transform duration-500 ease-out"
          style={{
            transform: prefersReduced
              ? undefined
              : `translate3d(${parallax.px * -0.45}px, ${parallax.py * -0.35}px, 0)`,
          }}
        >
          <video
            ref={videoRef}
            src="/assets/hero-bg.mp4"
            poster="/assets/hero-waves-bg.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full origin-center scale-[1.5] object-cover object-center sm:scale-100"
          />
        </div>
        {/* Seamless top & bottom mobile feathered fades */}
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#181818] to-transparent sm:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#181818]/75 to-[#181818] sm:hidden" />
      </div>

      {/* Subtle dark editorial scrim on desktop only (mobile keeps upper video bright & unobstructed) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden sm:block sm:bg-[linear-gradient(95deg,rgba(18,18,18,0.68)_0%,rgba(18,18,18,0.42)_44%,rgba(18,18,18,0.16)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1B1B1B]/80 to-transparent"
      />

      {/* Transparent Oversized Editorial INNOVATION Watermark (scroll-scrubbed) */}
      <div
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute -bottom-3 left-0 right-0 z-[1] select-none overflow-hidden whitespace-nowrap font-display text-[clamp(4.4rem,16.5vw,16.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.055em] text-white/[0.06] will-change-transform sm:-bottom-5"
      >
        INNOVATION
      </div>

      {/* Top spacer below floating navbar */}
      <div className="relative z-10 h-2 shrink-0" aria-hidden="true" />

      {/* Clean Editorial Typography: bottom-docked on mobile to leave video unobstructed; left-centered on desktop */}
      <div className="relative z-10 mx-auto mb-4 mt-auto flex w-full max-w-7xl items-end justify-center pb-1 pt-2 sm:my-auto sm:items-center sm:justify-start sm:py-10">
        <div
          ref={copyRef}
          className="flex w-full max-w-full flex-col items-center text-center will-change-transform sm:max-w-2xl sm:items-start sm:text-left"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-[#181818]/65 px-3 py-1 backdrop-blur-md sm:px-3.5 sm:py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DBDAD7] opacity-55" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#F2F1EE] sm:h-2 sm:w-2" />
            </span>
            <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#F2F1EE] sm:text-[11px] sm:tracking-[0.24em]">
              Digital Innovation Studio
            </span>
          </motion.div>

          <h1 className="mt-3 w-full font-display text-[clamp(2rem,9.2vw,3rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-white sm:mt-7 sm:text-[clamp(2.9rem,6.4vw,5.8rem)] sm:leading-[0.9] sm:tracking-[-0.045em]">
            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block"
                initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                animate={ready ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EASE }}
              >
                We Build
              </motion.span>
            </span>

            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block text-transparent [-webkit-text-stroke:1.4px_#F2F1EE] sm:[-webkit-text-stroke:2px_#DBDAD7]"
                initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                animate={ready ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                transition={{ duration: 0.76, delay: 0.28, ease: EASE }}
              >
                What&apos;s Next.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
            className="mt-2.5 w-full max-w-[320px] text-[12.5px] leading-snug text-[#F2F1EE]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:mt-6 sm:max-w-lg sm:text-base sm:leading-relaxed"
          >
            Transforming ambitious ideas into intelligent software, mobile applications, AI
            analytics, creative media and college technology solutions.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.54, ease: EASE }}
            className="mt-4 flex w-full max-w-[340px] flex-wrap items-center justify-center gap-2 sm:mt-9 sm:w-auto sm:max-w-none sm:justify-start sm:gap-4"
          >
            <MagneticButton
              onClick={() => onNavigate('services')}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#DBDAD7] px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-[#222222] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:bg-[#F2F1EE] active:scale-[0.97] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/35 bg-[#181818]/65 px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2F1EE] backdrop-blur-md transition-colors duration-300 hover:border-[#DBDAD7] hover:bg-[#DBDAD7]/15 active:scale-[0.97] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DBDAD7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Crisp Minimal Bottom Bar */}
      <div
        ref={bottomRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-2 border-t border-white/15 pt-3.5 text-xs text-[#DBDAD7]/80 will-change-transform sm:pt-5"
      >
        <p className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2F1EE] sm:text-[11px] sm:tracking-[0.2em]">
          {SITE_CONFIG.closingMessage}
        </p>

        <button
          type="button"
          onClick={() => onNavigate('services')}
          aria-label="Scroll to explore services"
          className="group inline-flex shrink-0 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#DBDAD7]/80 transition-colors hover:text-white sm:gap-2.5 sm:text-[11px] sm:tracking-[0.22em]"
        >
          <span className="hidden sm:inline">Scroll To Explore</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#181818]/60 backdrop-blur-md transition-colors duration-300 group-hover:border-[#DBDAD7] group-hover:bg-[#DBDAD7] group-hover:text-[#222222] sm:h-10 sm:w-10">
            <ArrowDown className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5 sm:h-3.5 sm:w-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
};
