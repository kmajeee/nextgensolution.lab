import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  GraduationCap,
  Megaphone,
  Palette,
  Smartphone,
  X,
} from 'lucide-react';
import {
  ACADEMIC_HIGHLIGHTS,
  SERVICES_DATA,
  type ServiceIconKey,
  type ServiceItem,
} from '../data/services';
import { TiltGlareCard } from './TiltGlareCard';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceName: string) => void;
}

const iconMap: Record<ServiceIconKey, React.ElementType> = {
  code: Code2,
  smartphone: Smartphone,
  barChart: BarChart3,
  megaphone: Megaphone,
  palette: Palette,
  graduationCap: GraduationCap,
};

gsap.registerPlugin(ScrollTrigger);

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Scrubbed header reveal (full crisp contrast)
      gsap.fromTo(
        '.services-header',
        { y: 30 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.services-header',
            start: 'top 94%',
            end: 'top 60%',
            scrub: 0.45,
          },
        }
      );

      // Service cards: scrubbed spatial entrance (full contrast, no images)
      const cards = gsap.utils.toArray<HTMLElement>('.service-pin-card');
      cards.forEach((card, idx) => {
        const colOffset = idx % 3 === 1 ? 42 : idx % 3 === 2 ? 28 : 20;

        gsap.fromTo(
          card,
          { y: colOffset, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 62%',
              scrub: 0.45,
            },
          }
        );
      });

      // Desktop differential column parallax across the 3x2 editorial grid
      mm.add('(min-width: 1024px)', () => {
        cards.forEach((card, idx) => {
          const drift = idx % 3 === 1 ? -32 : idx % 3 === 2 ? 20 : -12;
          gsap.to(card, {
            y: drift,
            ease: 'none',
            scrollTrigger: {
              trigger: '.services-masonry',
              start: 'top 65%',
              end: 'bottom top',
              scrub: 0.45,
            },
          });
        });
      });

      // Academic Technology Track band: scrubbed elevation + tile stagger (full contrast)
      gsap.fromTo(
        '.academic-band',
        { y: 36, scale: 0.97 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.academic-band',
            start: 'top 94%',
            end: 'top 60%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.academic-tile',
        { y: 18 },
        {
          y: 0,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: '.academic-band',
            start: 'top 90%',
            end: 'top 56%',
            scrub: 0.45,
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#DBDAD7] px-4 py-14 text-[#222222] sm:px-10 sm:py-24 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="services-header grid grid-cols-1 items-end gap-5 border-b border-[#222222]/15 pb-8 sm:gap-8 sm:pb-12 lg:grid-cols-12 will-change-transform">
          <div className="lg:col-span-7">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#575652] sm:text-xs sm:tracking-[0.24em]">
              Explore What We Create
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-[clamp(1.95rem,5vw,4.3rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#222222] sm:leading-[0.96] sm:tracking-editorial"
            >
              Discovery Gallery.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#575652] lg:col-span-5 lg:justify-self-end">
            Six distinct disciplines curated like visual pins — blending engineering, AI, growth,
            creative direction and academic innovation.
          </p>
        </div>

        {/* Clean Architectural 2-Col Mobile / 3x2 Desktop Grid (Picture-Free) */}
        <div className="services-masonry mt-8 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {SERVICES_DATA.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.id}
                onClick={() => setSelectedService(service)}
                data-cursor="hover"
                className="service-pin-card h-full will-change-transform"
              >
                <TiltGlareCard className="pin-card group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-4 sm:rounded-3xl sm:p-7">
                  {/* Top Index + Category + Icon */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-2">
                      <span className="font-display text-2xl font-bold leading-none tracking-[-0.04em] text-[#DBDAD7]/35 transition-colors duration-300 group-hover:text-[#DBDAD7] sm:text-4xl">
                        {service.number}
                      </span>
                      <span className="hidden w-fit items-center gap-1.5 rounded-full border border-white/15 bg-[#1B1B1B] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DBDAD7]/90 sm:inline-flex">
                        <span className="h-1 w-1 rounded-full bg-[#DBDAD7]" />
                        {service.categoryTag}
                      </span>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#1B1B1B] text-[#DBDAD7] transition-all duration-300 group-hover:border-[#DBDAD7] group-hover:bg-[#DBDAD7] group-hover:text-[#222222] sm:h-12 sm:w-12 sm:rounded-2xl">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.7} />
                    </span>
                  </div>

                  {/* Editorial Card Content */}
                  <div className="mt-5 flex flex-1 flex-col justify-between sm:mt-10">
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase leading-tight tracking-tight text-white transition-colors group-hover:text-[#DBDAD7] sm:text-xl md:text-2xl">
                        <span className="sm:hidden">{service.shortTitle}</span>
                        <span className="hidden sm:inline">{service.title}</span>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-snug text-[#A3A29E] sm:mt-3 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                        {service.summary}
                      </p>

                      {/* Micro deliverable chips (desktop/tablet) */}
                      <div className="mt-5 hidden flex-wrap gap-1.5 sm:flex">
                        {service.deliverables.slice(0, 4).map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-[#1B1B1B] px-2.5 py-1 text-[11px] text-[#D4D4D8]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 sm:mt-8 sm:pt-4">
                      <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:text-xs sm:tracking-[0.2em]">
                        Explore
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:rotate-12 group-hover:border-transparent group-hover:bg-[#DBDAD7] group-hover:text-[#222222] sm:h-8 sm:w-8">
                        <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                    </div>
                  </div>
                </TiltGlareCard>
              </article>
            );
          })}
        </div>

        {/* Academic Project Development Spotlight Band (8 even items, 4x2) */}
        <div className="academic-band mt-8 overflow-hidden rounded-2xl border border-[#222222] bg-[#222222] text-[#DBDAD7] shadow-[0_24px_60px_-20px_rgba(34,34,34,0.4)] will-change-transform sm:mt-14 sm:rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-white/10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#DBDAD7]/40 bg-[#DBDAD7]/15 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DBDAD7]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#DBDAD7]" />
                  Academic Technology Track
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                  College Software Projects Across All Years.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A3A29E]">
                  Structured software engineering, AI and documentation support crafted as an
                  academic technology and project development service for students from first year
                  through final-year major capstone builds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectServiceForContact('Academic Project Development')}
                className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#DBDAD7] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] hover:bg-[#F2F1EE] transition-opacity hover:opacity-90"
              >
                <span>Discuss an Academic Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-px bg-white/10 lg:col-span-7 lg:grid-cols-4">
              {ACADEMIC_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item}
                  className="academic-tile flex flex-col justify-between bg-[#1B1B1B] p-4 transition-colors duration-300 hover:bg-[#292928] sm:p-6"
                >
                  <span className="font-display text-[10px] font-semibold tracking-[0.22em] text-[#DBDAD7] sm:text-[11px]">
                    0{idx + 1}
                  </span>
                  <p className="mt-2.5 text-xs font-medium capitalize leading-snug text-white sm:mt-5 sm:text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            key="service-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#222222]/85 p-4 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              key={selectedService.id}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1B1B1B] text-white shadow-cardLift"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#222222]/75 text-white backdrop-blur-md transition-colors hover:border-[#DBDAD7] hover:text-[#DBDAD7]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative border-b border-white/10 bg-[#222222] px-6 pb-7 pt-10 sm:px-9 sm:pt-12">
                {(() => {
                  const ModalIcon = iconMap[selectedService.icon];
                  return (
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DBDAD7]/30 bg-[#1B1B1B] text-[#DBDAD7]">
                      <ModalIcon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                  );
                })()}
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#DBDAD7]">
                  Service {selectedService.number} · {selectedService.categoryTag}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-2 pr-12 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl"
                >
                  {selectedService.title}
                </h3>
              </div>

              <div className="p-6 sm:p-9">
                <p className="text-sm leading-relaxed text-[#A3A29E] sm:text-base">
                  {selectedService.detailedIntro}
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-[#DBDAD7]">
                    What&apos;s Included
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selectedService.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#292928] px-3.5 py-2.5 text-sm text-white/90"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#DBDAD7]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedService.academicTracks && (
                  <div className="mt-8 rounded-2xl border border-[#DBDAD7]/30 bg-[#292928] p-6">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#DBDAD7]">
                      Academic Project Development (All Years)
                    </h4>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selectedService.academicTracks.map((track) => (
                        <div
                          key={track.label}
                          className="rounded-xl border border-white/10 bg-[#1B1B1B] p-3.5"
                        >
                          <p className="font-display text-sm font-semibold text-white">
                            {track.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#A3A29E]">
                            {track.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-2">
                  <span className="mr-2 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A29E]">
                    Ideal For:
                  </span>
                  {selectedService.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedService.inquiryService;
                      setSelectedService(null);
                      onSelectServiceForContact(target);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#DBDAD7] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] hover:bg-[#F2F1EE] transition-opacity hover:opacity-90"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="rounded-full border border-white/20 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
