import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Centralized 3D Perspective Page-to-Page Cinema Engine.
 * Strictly transforms section frames with perspective, translateZ, scale,
 * rotateX/Y, and transform-origin on scroll — zero content, color, layout,
 * or UI changes, and zero scroll locking.
 *
 * Modals inside Services & Projects remain true viewport-centered `position: fixed`
 * overlays because only their inner content containers (`> div.relative.z-10`) transform.
 */
export const CinematicScroll3D: React.FC = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    const buildSceneTimelines = (depthFactor: number) => {
      const z = (val: number) => Math.round(val * depthFactor);
      const r = (deg: number) => Number((deg * depthFactor).toFixed(2));
      const s = (delta: number) => Number((1 - delta * depthFactor).toFixed(3));

      // Apply clean GPU hints and per-section perspective vanishing point
      const stageSelectors = [
        '#services',
        '#about',
        '#projects',
        '#process',
        '#contact',
        '[data-cinema="lab"]',
        '[data-cinema="why"]',
        '[data-cinema="cta"]',
      ];
      stageSelectors.forEach((sel) => {
        const el = document.querySelector<HTMLElement>(sel);
        if (el) {
          el.style.perspective = depthFactor >= 0.9 ? '1500px' : '1100px';
          el.style.overflowX = 'clip';
        }
      });

      const homeFrame = document.querySelector<HTMLElement>('[data-cinema="home"]');
      if (homeFrame) {
        homeFrame.style.perspective = '1600px';
        homeFrame.style.overflowX = 'clip';
        const homeSection = document.getElementById('home');
        if (homeSection) {
          gsap.fromTo(
            homeSection,
            {
              z: 0,
              scale: 1,
              rotateX: 0,
              transformOrigin: '50% 88%',
              willChange: 'transform',
            },
            {
              z: z(-240),
              scale: s(0.11),
              rotateX: r(7),
              ease: 'none',
              scrollTrigger: {
                trigger: homeFrame,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }
      }

      // Reusable helper for crisp, full-contrast 3D scene entrance + exit
      const animateStage = (
        triggerSel: string,
        targetSel: string,
        enterFrom: gsap.TweenVars,
        exitTo?: gsap.TweenVars
      ) => {
        const trigger = document.querySelector<HTMLElement>(triggerSel);
        const target = document.querySelector<HTMLElement>(targetSel);
        if (!trigger || !target) return;

        // Clear visual origin
        gsap.set(target, { willChange: 'transform' });

        // Unique 3D Entrance (settles cleanly at 100% flat BEFORE section fills viewport!)
        gsap.fromTo(
          target,
          enterFrom,
          {
            z: 0,
            x: 0,
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger,
              start: 'top 98%',
              end: 'top 38%',
              scrub: 0.45,
            },
          }
        );

        // Unique 3D Exit (only begins as the section bottom approaches top half of viewport!)
        if (exitTo) {
          gsap.to(target, {
            ...exitTo,
            ease: 'power2.in',
            immediateRender: false,
            scrollTrigger: {
              trigger,
              start: 'bottom 58%',
              end: 'bottom top',
              scrub: 0.45,
            },
          });
        }
      };

      // 01 → 02: SERVICES emerges forward from depth, then tilts up & back toward Lab
      animateStage(
        '#services',
        '#services > div.relative.z-10',
        {
          z: z(-185),
          scale: s(0.085),
          rotateX: r(-6),
          y: z(32),
          transformOrigin: '50% 0%',
        },
        {
          z: z(-150),
          scale: s(0.065),
          rotateX: r(5.5),
          transformOrigin: '50% 100%',
        }
      );

      // INNOVATION LAB: subtle forward dolly with sleek horizontal Y-axis swing
      animateStage(
        '[data-cinema="lab"]',
        '[data-cinema="lab"] > section > div.relative.z-10',
        {
          z: z(-145),
          scale: s(0.07),
          rotateY: r(3.5),
          transformOrigin: '50% 50%',
        },
        {
          z: z(-125),
          scale: s(0.06),
          rotateY: r(-3),
          transformOrigin: '50% 50%',
        }
      );

      // 02 → 03: ABOUT unfolds from behind with perspective tilt, recedes cleanly into Projects
      animateStage(
        '#about',
        '#about > div.relative.z-10',
        {
          z: z(-165),
          scale: s(0.08),
          rotateX: r(-5.5),
          y: z(28),
          transformOrigin: '50% 0%',
        },
        {
          z: z(-180),
          scale: s(0.09),
          rotateX: r(5),
          transformOrigin: '50% 100%',
        }
      );

      // WHY CHOOSE: architectural side-angle swing into square
      animateStage(
        '[data-cinema="why"]',
        '[data-cinema="why"] > section > div',
        {
          z: z(-115),
          scale: s(0.065),
          rotateY: r(-3.5),
          transformOrigin: '50% 50%',
        },
        {
          z: z(-95),
          scale: s(0.05),
          rotateX: r(3.5),
          transformOrigin: '50% 100%',
        }
      );

      // 03 → 04: PROJECTS glides forward in 3D with dynamic X/Y perspective, exits backward into Process
      animateStage(
        '#projects',
        '#projects > div.relative.z-10',
        {
          z: z(-175),
          scale: s(0.08),
          rotateX: r(-5),
          rotateY: r(2.5),
          y: z(30),
          transformOrigin: '50% 0%',
        },
        {
          z: z(-150),
          scale: s(0.07),
          rotateX: r(4.5),
          transformOrigin: '50% 100%',
        }
      );

      // PROCESS: clean forward dolly (keeps exact line-and-node geometry 100% intact!)
      animateStage(
        '#process',
        '#process > div.relative.z-10',
        {
          z: z(-120),
          scale: s(0.065),
          y: z(24),
          transformOrigin: '50% 50%',
        },
        {
          z: z(-110),
          scale: s(0.055),
          transformOrigin: '50% 100%',
        }
      );

      // FINAL CTA: dramatic cinematic zoom arrival before settling into Contact
      animateStage(
        '[data-cinema="cta"]',
        '[data-cinema="cta"] > section > div.relative.z-10',
        {
          z: z(-135),
          scale: s(0.09),
          rotateX: r(-4),
          transformOrigin: '50% 50%',
        },
        {
          z: z(-110),
          scale: s(0.06),
          rotateX: r(3.5),
          transformOrigin: '50% 100%',
        }
      );

      // 04 → FINAL: CONTACT glides upward & forward from depth, settling 100% solid & flat
      animateStage('#contact', '#contact > div.relative.z-10', {
        z: z(-145),
        scale: s(0.065),
        rotateX: r(-4.5),
        y: z(46),
        transformOrigin: '50% 0%',
      });
    };

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => buildSceneTimelines(1));
      return () => ctx.revert();
    });

    mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
      const ctx = gsap.context(() => buildSceneTimelines(0.65));
      return () => ctx.revert();
    });

    mm.add('(max-width: 767px)', () => {
      const ctx = gsap.context(() => buildSceneTimelines(0.4));
      return () => ctx.revert();
    });

    // Refresh once layout & fonts stabilize
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return null;
};
