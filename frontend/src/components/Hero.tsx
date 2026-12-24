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
  const discWrapRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Tactile mouse-tilt & dynamic specular sheen
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35, px: 0, py: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      ry: (nx - 0.5) * 14,
      rx: (ny - 0.5) * -12,
      gx: nx * 100,
      gy: ny * 100,
      px: (nx - 0.5) * 20,
      py: (ny - 0.5) * 14,
    });
  };

  const handleMouseLeave = () =>
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, px: 0, py: 0 });

  // Reversible GSAP ScrollTrigger scrub choreography tied directly to scroll progress
  useEffect(() => {
    if (!sectionRef.current || prefersReduced) return;

    const ctx = gsap.context(() => {
      // Silky wave backdrop drifts with deeper parallax on scroll
      gsap.to('.hero-wave-bg', {
        scale: 1.1,
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });

      // Transparent giant INNOVATION watermark glides boldly across bottom edge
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

      if (discWrapRef.current) {
        gsap.to(discWrapRef.current, {
          y: -46,
          scale: 0.92,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '6% top',
            end: '84% top',
            scrub: 0.45,
          },
        });
      }

      // Dual orbital rings counter-rotate on inner wrappers (preserving 3D tilt!)
      gsap.to('.hero-orbit-a-spin', {
        rotate: 45,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '90% top',
          scrub: 0.5,
        },
      });

      gsap.to('.hero-orbit-b-spin', {
        rotate: -38,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '90% top',
          scrub: 0.5,
        },
      });

      // Micro spheres drift subtly outward on scroll
      gsap.to('.hero-sphere-1', { x: -24, y: -18, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      gsap.to('.hero-sphere-2', { x: 28, y: -22, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      gsap.to('.hero-sphere-3', { x: -26, y: 24, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      gsap.to('.hero-sphere-4', { x: 24, y: 22, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });

      gsap.to('.hero-eclipse-back', {
        y: 22,
        x: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '85% top',
          scrub: 0.5,
        },
      });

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
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#E6E5E0] px-4 pb-4 pt-[74px] text-[#222222] sm:px-10 sm:pb-8 sm:pt-28 md:px-14 lg:px-16"
    >
      {/* Bespoke Warm-Stone Sculptural Frosted-Glass Wave Backdrop (Scroll Scrub + Mouse Parallax + Ambient Float) */}
      <div
        aria-hidden="true"
        className="hero-wave-bg pointer-events-none absolute inset-[-4%] will-change-transform"
      >
        <div
          className="h-full w-full transition-transform duration-500 ease-out"
          style={{
            transform: prefersReduced
              ? undefined
              : `translate3d(${tilt.px * -0.55}px, ${tilt.py * -0.45}px, 0)`,
          }}
        >
          <img
            src="/assets/hero-waves-bg.jpg"
            alt=""
            className="animate-hero-wave h-full w-full object-cover object-[72%_bottom] sm:object-right"
          />
        </div>
      </div>

      {/* Sweeping diagonal studio light beam across the frosted-glass waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-hero-sheen absolute -inset-y-10 left-0 w-[42%] bg-gradient-to-r from-transparent via-white/40 to-transparent blur-2xl" />
      </div>

      {/* Soft alabaster-stone gradient wash on left for razor-sharp headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(238,237,233,0.92)_0%,rgba(232,231,227,0.68)_38%,rgba(219,218,215,0.12)_72%,rgba(205,204,199,0.22)_100%)]"
      />

      {/* Subtle top-to-bottom atmospheric blend into dark marquee below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#CBCAC4]/45 to-transparent"
      />

      {/* Transparent Oversized Editorial INNOVATION Watermark (scroll-scrubbed) */}
      <div
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute -bottom-3 left-0 right-0 z-[1] select-none overflow-hidden whitespace-nowrap font-display text-[clamp(4.4rem,16.5vw,16.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.055em] text-[#222222]/[0.065] will-change-transform sm:-bottom-5"
      >
        INNOVATION
      </div>

      {/* Main Asymmetric Split Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-3 py-1 sm:gap-10 sm:py-10 lg:grid-cols-12 lg:gap-8">
        {/* Right on desktop / Top on mobile: Luminous Eclipse Disc + Dual Intersecting Glass Orbits + Micro Spheres */}
        <div
          ref={discWrapRef}
          className="order-1 flex items-center justify-center will-change-transform lg:order-2 lg:col-span-5 lg:justify-center"
          style={{ perspective: '1400px' }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.88, y: 24 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.88, y: 24 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="relative flex h-[196px] w-[196px] items-center justify-center sm:h-[400px] sm:w-[400px] lg:h-[450px] lg:w-[450px]"
            style={{
              transform: `rotateY(${tilt.ry * 0.7}deg) rotateX(${tilt.rx * 0.7}deg)`,
              transformStyle: 'preserve-3d',
              transition: 'transform 0.32s ease-out',
            }}
          >
            {/* Soft ambient circular halo glow behind disc */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[186px] w-[186px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(235,234,230,0.45)_52%,transparent_76%)] blur-2xl sm:h-[380px] sm:w-[380px]"
              style={{ transform: 'translateZ(-45px)' }}
            />

            {/* Intersecting Glowing Orbital Ring A */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[242px] w-[242px] sm:h-[480px] sm:w-[480px] lg:h-[540px] lg:w-[540px]"
              style={{
                transform: 'rotateX(70deg) rotateZ(-28deg) translateZ(22px)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="hero-orbit-a-spin relative h-full w-full will-change-transform">
                <div className="h-full w-full rounded-full border-[1.5px] border-white/85 shadow-[0_0_20px_rgba(255,255,255,0.8),inset_0_0_12px_rgba(34,34,34,0.12)] sm:border-[2px]" />
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#222222] shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:-top-1.5 sm:h-3 sm:w-3" />
              </div>
            </div>

            {/* Intersecting Glowing Orbital Ring B */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[212px] w-[212px] sm:h-[420px] sm:w-[420px] lg:h-[470px] lg:w-[470px]"
              style={{
                transform: 'rotateX(68deg) rotateZ(18deg) translateZ(-12px)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="hero-orbit-b-spin relative h-full w-full will-change-transform">
                <div className="h-full w-full rounded-full border-[1.5px] border-white/75 shadow-[0_0_14px_rgba(255,255,255,0.65)]" />
                <span className="absolute bottom-1.5 right-8 h-2 w-2 rounded-full bg-[#ECEBE8] shadow-[0_0_12px_rgba(255,255,255,0.95)] sm:bottom-2 sm:right-12 sm:h-2.5 sm:w-2.5" />
              </div>
            </div>

            {/* Tactile Floating Monochrome Micro-Spheres (Glossy Obsidian & Pearl Stone) */}
            {/* Each sphere separates scroll-scrub wrapper, mouse parallax, and idle CSS bob so motions stack smoothly */}
            <div
              aria-hidden="true"
              className="hero-sphere-1 pointer-events-none absolute left-1 top-9 z-30 will-change-transform sm:left-2 sm:top-20"
            >
              <div
                className="transition-transform duration-300 ease-out"
                style={{
                  transform: `translateZ(38px) translate(${tilt.px * -0.5}px, ${tilt.py * -0.5}px)`,
                }}
              >
                <span className="animate-sphere-a block h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle_at_32%_28%,#575652_0%,#222222_52%,#0F0F0E_100%)] shadow-[0_8px_16px_-4px_rgba(0,0,0,0.45)] sm:h-4 sm:w-4" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hero-sphere-2 pointer-events-none absolute right-0 top-4 z-30 will-change-transform sm:right-0 sm:top-8"
            >
              <div
                className="transition-transform duration-300 ease-out"
                style={{
                  transform: `translateZ(42px) translate(${tilt.px * 0.65}px, ${tilt.py * -0.45}px)`,
                }}
              >
                <span className="animate-sphere-b block h-3.5 w-3.5 rounded-full bg-[radial-gradient(circle_at_32%_28%,#5F5E5A_0%,#222222_55%,#121211_100%)] shadow-[0_10px_20px_-6px_rgba(0,0,0,0.48)] sm:h-6 sm:w-6" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hero-sphere-3 pointer-events-none absolute bottom-6 left-0 z-30 will-change-transform sm:bottom-14 sm:-left-2"
            >
              <div
                className="transition-transform duration-300 ease-out"
                style={{
                  transform: `translateZ(48px) translate(${tilt.px * -0.7}px, ${tilt.py * 0.55}px)`,
                }}
              >
                <span className="animate-sphere-c block h-4 w-4 rounded-full bg-[radial-gradient(circle_at_30%_26%,#555450_0%,#222222_56%,#111110_100%)] shadow-[0_12px_22px_-6px_rgba(0,0,0,0.5)] sm:h-7 sm:w-7" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hero-sphere-4 pointer-events-none absolute bottom-1.5 left-12 z-30 will-change-transform sm:bottom-5 sm:left-20"
            >
              <div
                className="transition-transform duration-300 ease-out"
                style={{
                  transform: `translateZ(36px) translate(${tilt.px * 0.4}px, ${tilt.py * 0.5}px)`,
                }}
              >
                <span className="animate-sphere-a-delay block h-3 w-3 rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#E7E6E2_55%,#B9B8B2_100%)] shadow-[0_8px_16px_-6px_rgba(34,34,34,0.3)] sm:h-5 sm:w-5" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-24 -right-2 z-20 hidden sm:block"
            >
              <div
                className="transition-transform duration-300 ease-out"
                style={{
                  transform: `translateZ(30px) translate(${tilt.px * 0.5}px, ${tilt.py * 0.4}px)`,
                }}
              >
                <span className="animate-sphere-b-delay block h-6 w-6 rounded-full bg-[radial-gradient(circle_at_30%_28%,#A3A29E_0%,#575652_62%,#2B2B29_100%)] shadow-[0_14px_24px_-6px_rgba(34,34,34,0.4)] sm:h-7 sm:w-7" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 top-1/2 z-30 hidden -translate-y-1/2 sm:left-12 sm:block"
            >
              <span
                className="animate-sphere-c-delay block h-4 w-4 rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#ECEBE8_58%,#C4C3BF_100%)] shadow-[0_10px_20px_-6px_rgba(34,34,34,0.28)] sm:h-5 sm:w-5"
                style={{ transform: 'translateZ(46px)' }}
              />
            </div>

            {/* Deep Obsidian Eclipse Shadow Crescent Offset Behind Disc */}
            <div
              aria-hidden="true"
              className="hero-eclipse-back pointer-events-none absolute h-[154px] w-[154px] translate-x-1.5 translate-y-2 rounded-full bg-[linear-gradient(150deg,#2F2F2D_0%,#1C1C1B_52%,#111110_100%)] shadow-[0_26px_54px_-18px_rgba(20,20,18,0.58)] will-change-transform sm:h-[304px] sm:w-[304px] sm:translate-x-2.5 sm:translate-y-3.5 sm:shadow-[0_38px_72px_-20px_rgba(20,20,18,0.58)] lg:h-[348px] lg:w-[348px]"
              style={{ transform: 'translateZ(-16px) translate(8px, 10px)' }}
            />

            {/* Primary Luminous Frosted-Alabaster Stone Disc */}
            <div
              className="relative flex h-[154px] w-[154px] items-center justify-center overflow-hidden rounded-full border-[2px] border-white/95 bg-[radial-gradient(circle_at_30%_24%,#FFFFFF_0%,#F1F0EC_46%,#D7D6D1_100%)] shadow-[inset_0_4px_16px_rgba(255,255,255,1),inset_0_-14px_26px_rgba(34,34,34,0.14),0_22px_48px_-18px_rgba(20,20,18,0.42)] sm:h-[304px] sm:w-[304px] lg:h-[348px] lg:w-[348px]"
              style={{ transform: 'translateZ(14px)' }}
            >
              {/* Soft inner beveled glass rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-full border border-white/75 shadow-[inset_0_1px_6px_rgba(34,34,34,0.06)] sm:inset-4"
              />

              {/* Dynamic cursor specular light sheen across the disc */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-85"
                style={{
                  background: `radial-gradient(circle 250px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.75), transparent 68%)`,
                }}
              />

              {/* Official Dark NS' Lab Lockup (includes "Innovation Has No Limits.") */}
              <img
                src="/assets/nslab-lockup-dark.png"
                alt="NS' Lab — Innovation Has No Limits."
                className="relative z-10 h-auto w-[96px] select-none object-contain drop-shadow-[0_12px_20px_rgba(34,34,34,0.16)] sm:w-[192px] lg:w-[222px]"
                style={{ transform: 'translateZ(26px)' }}
              />
            </div>
          </motion.div>
        </div>

        {/* Left on desktop / Bottom on mobile: Bold Editorial Typography */}
        <div
          ref={copyRef}
          className="order-2 flex flex-col items-center text-center will-change-transform lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#222222]/15 bg-[#F4F3F0]/85 px-3 py-1 shadow-[0_8px_24px_-12px_rgba(34,34,34,0.18)] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#222222] opacity-40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#222222] sm:h-2 sm:w-2" />
            </span>
            <span className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222] sm:text-[11px] sm:tracking-[0.24em]">
              Digital Innovation Studio
            </span>
          </motion.div>

          <h1 className="mt-3 font-display text-[clamp(2.2rem,9.6vw,2.9rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em] text-[#222222] sm:mt-7 sm:text-[clamp(2.7rem,6.3vw,5.8rem)] sm:leading-[0.9] sm:tracking-[-0.045em]">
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
                className="block text-transparent [-webkit-text-stroke:1.4px_#222222] sm:[-webkit-text-stroke:2px_#222222]"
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
            className="mt-2.5 max-w-[320px] text-[13px] leading-[1.48] text-[#4C4B47] sm:mt-6 sm:max-w-md sm:text-base sm:leading-relaxed lg:max-w-lg"
          >
            Transforming ambitious ideas into intelligent software, mobile applications, AI
            analytics, creative media and college technology solutions.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.54, ease: EASE }}
            className="mt-5 flex flex-nowrap items-center justify-center gap-2 sm:mt-9 sm:flex-wrap sm:gap-4 lg:justify-start"
          >
            <MagneticButton
              onClick={() => onNavigate('services')}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#222222] px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ECEBE8] shadow-[0_14px_30px_-14px_rgba(20,20,18,0.55)] transition-colors duration-300 hover:bg-[#31312F] active:scale-[0.97] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#222222]/25 bg-[#F4F3F0]/80 px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-[#222222] backdrop-blur-md transition-colors duration-300 hover:border-[#222222] hover:bg-[#222222] hover:text-[#ECEBE8] active:scale-[0.97] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Crisp Minimal Bottom Bar */}
      <div
        ref={bottomRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-2 border-t border-[#222222]/15 pt-3 text-xs text-[#575652] will-change-transform sm:pt-5"
      >
        <p className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-[#222222] sm:text-[11px] sm:tracking-[0.2em]">
          {SITE_CONFIG.closingMessage}
        </p>

        <button
          type="button"
          onClick={() => onNavigate('services')}
          aria-label="Scroll to explore services"
          className="group inline-flex shrink-0 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#4C4B47] transition-colors hover:text-[#222222] sm:gap-2.5 sm:text-[11px] sm:tracking-[0.22em]"
        >
          <span className="hidden sm:inline">Scroll To Explore</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#222222]/20 bg-[#F4F3F0]/85 backdrop-blur-md transition-colors duration-300 group-hover:border-[#222222] group-hover:bg-[#222222] group-hover:text-[#ECEBE8] sm:h-10 sm:w-10">
            <ArrowDown className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5 sm:h-3.5 sm:w-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
};
