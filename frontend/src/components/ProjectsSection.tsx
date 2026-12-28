import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { TiltGlareCard } from './TiltGlareCard';

interface ProjectsSectionProps {
  onEnquireSimilar: (project: ProjectItem) => void;
  projects: ProjectItem[];
}

// Pinterest-inspired asymmetrical card aspect ratios
const MASONRY_ASPECTS = [
  'md:aspect-[4/5]',
  'md:aspect-[16/10]',
  'md:aspect-square',
  'md:aspect-[4/5]',
  'md:aspect-[16/11]',
  'md:aspect-square',
  'md:aspect-[16/10]',
  'md:aspect-[4/5]',
];

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onEnquireSimilar,
  projects,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header',
        { y: 28 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects-header',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 0.45,
          },
        }
      );

      gsap.fromTo(
        '.projects-wall-wrap',
        { y: 34 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects-wall-wrap',
            start: 'top 94%',
            end: 'top 62%',
            scrub: 0.45,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Re-bind responsive image scroll choreography whenever filter changes
  // (No clipPath gaps or heavy over-zoom that crops objects on mobile!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: gentle edge-to-edge window parallax (always fills frame cleanly)
      mm.add('(min-width: 768px)', () => {
        const imgs = gsap.utils.toArray<HTMLElement>('.project-pin-img');
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.08, yPercent: -3 },
            {
              scale: 1.08,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            }
          );
        });
      });

      // Mobile: keep image 100% uncropped edge-to-edge, subtle card rise only
      mm.add('(max-width: 767px)', () => {
        const frames = gsap.utils.toArray<HTMLElement>('.project-card-frame');
        frames.forEach((frame) => {
          gsap.fromTo(
            frame,
            { y: 18 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top 96%',
                end: 'top 68%',
                scrub: 0.4,
              },
            }
          );
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [filteredProjects]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#DBDAD7] px-4 py-14 text-[#222222] sm:px-10 sm:py-24 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="projects-header flex flex-col justify-between gap-4 border-b border-[#222222]/15 pb-8 will-change-transform sm:flex-row sm:items-end sm:gap-6 sm:pb-12">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#575652] sm:text-xs sm:tracking-[0.24em]">
              Ideas In Action
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-[clamp(1.9rem,5vw,4.3rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#222222] sm:leading-[0.96] sm:tracking-editorial"
            >
              Project Discovery Wall.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#575652]">
            Explore prototypes, academic engineering builds and internal concepts in a dynamic
            masonry showcase.
          </p>
        </div>

        {/* Category Filter Pills — single scrollable strip on mobile */}
        <div
          className="no-scrollbar -mx-4 mt-7 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-10 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-medium tracking-wide transition-colors duration-300 sm:px-4 sm:text-xs ${
                  active
                    ? 'text-[#DBDAD7]'
                    : 'border border-[#222222]/20 bg-[#ECEBE8] text-[#222222]/80 hover:border-[#222222] hover:text-[#222222]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#222222]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Pinterest-Style Asymmetrical Masonry Project Wall */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-[#292928] p-12 text-center">
            <p className="font-display text-lg text-white">No projects in this category yet.</p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 rounded-full bg-[#DBDAD7] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#222222] hover:bg-[#F2F1EE]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="projects-wall-wrap mt-7 grid grid-cols-2 gap-3 will-change-transform sm:mt-12 md:block md:columns-2 md:gap-6 md:space-y-6 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const aspect = MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length];
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setSelectedProject(project)}
                    data-cursor="hover"
                    className="break-inside-avoid"
                  >
                    <div className="project-card-frame will-change-transform">
                    <TiltGlareCard className="pin-card group cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl">
                      {/* Variable-Height Visual Preview */}
                    <div className={`relative aspect-square w-full overflow-hidden bg-[#1B1B1B] sm:aspect-[4/3] ${aspect}`}>
                      <img
                        src={project.image || '/assets/project-pulsebi.jpg'}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (!img.dataset.fallbackApplied) {
                            img.dataset.fallbackApplied = '1';
                            img.src = '/assets/project-pulsebi.jpg';
                          }
                        }}
                        className="project-pin-img h-full w-full object-cover object-center transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                      {/* Floating Top Badges (clean on narrow phones) */}
                      <div className="absolute left-2.5 right-2.5 top-2.5 hidden flex-wrap items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4 sm:flex">
                        <span className="rounded-full border border-white/15 bg-[#222222]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                          {project.classification}
                        </span>
                        <span className="rounded-full bg-[#DBDAD7]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#222222] backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>

                      {/* Bottom Floating Title Overlay inside pin */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                        <div className="flex items-end justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="line-clamp-2 font-display text-[13px] font-bold uppercase leading-tight tracking-tight text-white sm:truncate sm:text-2xl">
                              {project.title}
                            </h3>
                            <p className="mt-0.5 line-clamp-1 text-[10px] font-medium text-[#D4D4D8] sm:mt-1.5 sm:text-xs">
                              {project.subtitle}
                            </p>
                          </div>
                          <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#222222]/60 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-12 group-hover:border-transparent group-hover:bg-[#DBDAD7] group-hover:text-[#222222] sm:flex">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Compact Stack + Hover Details (desktop/tablet) */}
                    <div className="hidden p-5 sm:block">
                      <p className="line-clamp-3 text-xs leading-relaxed text-[#A3A29E]">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#1B1B1B] px-2.5 py-1 text-[10px] font-medium text-[#E4E4E7]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    </TiltGlareCard>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#222222]/85 p-4 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1B1B1B] text-white shadow-cardLift"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#222222]/75 text-white backdrop-blur-md transition-colors hover:border-[#DBDAD7] hover:text-[#DBDAD7]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#222222]">
                <img
                  src={selectedProject.image || '/assets/project-pulsebi.jpg'}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#DBDAD7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]">
                    {selectedProject.classification}
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#A3A29E]">
                    {selectedProject.yearTag}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A3A29E]">
                  {selectedProject.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                  {selectedProject.description}
                </p>

                {selectedProject.highlights.length > 0 && (
                  <div className="mt-7 border-t border-white/10 pt-6">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#DBDAD7]">
                      Architecture &amp; Key Highlights
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {selectedProject.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-sm text-white/90">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DBDAD7]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-7 border-t border-white/10 pt-6">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#DBDAD7]">
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/15 bg-[#292928] px-3 py-1.5 text-xs font-medium text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const project = selectedProject;
                      setSelectedProject(null);
                      onEnquireSimilar(project);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#DBDAD7] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#222222] hover:bg-[#F2F1EE] transition-opacity hover:opacity-90"
                  >
                    <span>Build Something Similar</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  {selectedProject.projectUrl && (
                    <a
                      href={selectedProject.projectUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DBDAD7]/50 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#DBDAD7]/10"
                    >
                      <span>Open Live Project</span>
                      <ArrowUpRight className="h-4 w-4 text-[#DBDAD7]" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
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
