import React, { useState } from 'react';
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

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-stone-brand px-6 py-24 text-obsidian sm:px-10 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-obsidian/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ duration: 0.5 }}
              className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-obsidian-muted"
            >
              01 — Capabilities
            </motion.p>
            <motion.h2
              id="services-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.16 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold uppercase leading-[0.98] tracking-editorial text-obsidian"
            >
              What We Create.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-base leading-relaxed text-obsidian-muted lg:col-span-5 lg:justify-self-end"
          >
            Technology and creativity working together to solve real-world challenges — from
            production business platforms to student innovation across every academic year.
          </motion.p>
        </div>

        {/* Six Premium Editorial Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = iconMap[service.icon];
            const isEdTech = service.id === 'education-technology';
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{
                  delay: (idx % 3) * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedService(service)}
                data-cursor="hover"
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-1.5 sm:p-8 ${
                  isEdTech
                    ? 'border-obsidian bg-obsidian text-stone-brand shadow-darkGlow hover:bg-obsidian-deep'
                    : 'border-obsidian/15 bg-stone-soft text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-stone-brand hover:shadow-editorial'
                }`}
              >
                <div>
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-start justify-between">
                    <span
                      className={`font-display text-xs font-semibold tracking-[0.22em] transition-colors duration-300 ${
                        isEdTech
                          ? 'text-stone-muted'
                          : 'text-obsidian-muted group-hover:text-stone-muted'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-500 group-hover:rotate-6 group-hover:scale-105 ${
                        isEdTech
                          ? 'border-stone-brand/25 bg-stone-brand/10 text-stone-brand'
                          : 'border-obsidian/15 bg-stone-brand text-obsidian group-hover:border-stone-brand/25 group-hover:bg-stone-brand/10 group-hover:text-stone-brand'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-7 font-display text-xl font-bold uppercase leading-tight tracking-tight sm:text-2xl">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed transition-colors duration-300 ${
                      isEdTech
                        ? 'text-stone-brand/75'
                        : 'text-obsidian-muted group-hover:text-stone-brand/75'
                    }`}
                  >
                    {service.summary}
                  </p>

                  {/* Preview Deliverables */}
                  <ul className="mt-6 space-y-2">
                    {service.deliverables.slice(0, 5).map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 text-xs transition-colors duration-300 ${
                          isEdTech
                            ? 'text-stone-brand/85'
                            : 'text-obsidian/80 group-hover:text-stone-brand/85'
                        }`}
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${
                            isEdTech
                              ? 'bg-stone-brand'
                              : 'bg-obsidian group-hover:bg-stone-brand'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                    {service.deliverables.length > 5 && (
                      <li
                        className={`pt-1 text-[11px] font-medium ${
                          isEdTech
                            ? 'text-stone-muted'
                            : 'text-obsidian-muted group-hover:text-stone-muted'
                        }`}
                      >
                        + {service.deliverables.length - 5} more capabilities
                        {isEdTech ? ' + Academic Projects (All Years)' : ''}
                      </li>
                    )}
                  </ul>
                </div>

                {/* Footer CTA */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedService(service);
                  }}
                  className={`mt-8 flex w-full items-center justify-between border-t pt-5 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isEdTech
                      ? 'border-stone-brand/15 text-stone-brand'
                      : 'border-obsidian/15 text-obsidian group-hover:border-stone-brand/15 group-hover:text-stone-brand'
                  }`}
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Dedicated Academic Project Development Spotlight Band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.14 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 overflow-hidden rounded-2xl border border-obsidian bg-obsidian text-stone-brand shadow-darkGlow"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:border-r lg:border-stone-brand/15">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-stone-brand/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-brand">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Academic Technology Track
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-tight tracking-tight sm:text-3xl">
                  College Software Projects Across All Years.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-stone-brand/75">
                  Structured software engineering, AI and documentation support crafted as an
                  academic technology and project development service for students from first year
                  through final-year major capstone builds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectServiceForContact('Academic Project Development')}
                className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-stone-brand px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-stone-soft"
              >
                <span>Discuss an Academic Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-px bg-stone-brand/15 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-4">
              {ACADEMIC_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item}
                  className="flex flex-col justify-between bg-obsidian p-6 transition-colors duration-300 hover:bg-obsidian-elevated"
                >
                  <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-stone-muted">
                    0{idx + 1}
                  </span>
                  <p className="mt-4 text-sm font-medium capitalize leading-snug text-stone-brand">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian-deep/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              key={selectedService.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-obsidian/15 bg-stone-brand p-6 text-obsidian shadow-darkGlow sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/20 text-obsidian transition-colors hover:bg-obsidian hover:text-stone-brand"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-obsidian-muted">
                Service {selectedService.number}
              </p>
              <h3
                id="service-modal-title"
                className="mt-2 pr-12 font-display text-2xl font-bold uppercase leading-tight tracking-tight sm:text-4xl"
              >
                {selectedService.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-obsidian-muted sm:text-base">
                {selectedService.detailedIntro}
              </p>

              {/* Deliverables */}
              <div className="mt-8 border-t border-obsidian/15 pt-6">
                <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-obsidian">
                  What&apos;s Included
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-obsidian/10 bg-stone-soft px-3.5 py-2.5 text-sm text-obsidian"
                    >
                      <Check className="h-4 w-4 shrink-0 text-obsidian" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academic Tracks when Education Tech is open */}
              {selectedService.academicTracks && (
                <div className="mt-8 rounded-2xl bg-obsidian p-6 text-stone-brand">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-stone-muted">
                    Academic Project Development (All Years)
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedService.academicTracks.map((track) => (
                      <div
                        key={track.label}
                        className="rounded-xl border border-stone-brand/15 bg-obsidian-elevated/60 p-3.5"
                      >
                        <p className="font-display text-sm font-semibold text-stone-brand">
                          {track.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-stone-brand/70">
                          {track.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ideal For */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="mr-2 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-muted">
                  Ideal For:
                </span>
                {selectedService.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-obsidian/20 px-3 py-1 text-xs font-medium text-obsidian"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-obsidian/15 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedService.inquiryService;
                    setSelectedService(null);
                    onSelectServiceForContact(target);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-brand transition-colors hover:bg-obsidian-elevated"
                >
                  <span>Enquire About This Service</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full border border-obsidian/25 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-obsidian/10"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
