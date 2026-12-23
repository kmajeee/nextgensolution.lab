import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

interface ProjectsSectionProps {
  onEnquireSimilar: (project: ProjectItem) => void;
  projects: ProjectItem[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onEnquireSimilar,
  projects,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-obsidian px-6 py-24 text-stone-brand sm:px-10 md:px-14 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-stone-brand/15 pb-12"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-stone-muted">
            04 — Selected Work &amp; R&amp;D
          </p>
          <h2
            id="projects-heading"
            className="mt-3 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold uppercase leading-[0.98] tracking-editorial text-stone-soft"
          >
            Ideas In Action.
          </h2>
        </motion.div>

        {/* Category Filters */}
        <div
          className="mt-10 flex flex-wrap gap-2"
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
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-300 ${
                  active
                    ? 'text-obsidian'
                    : 'border border-stone-brand/20 text-stone-brand/75 hover:border-stone-brand/50 hover:text-stone-brand'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-stone-brand"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-stone-brand/15 bg-obsidian-elevated/40 p-12 text-center">
            <p className="font-display text-lg text-stone-soft">No projects in this category yet.</p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 rounded-full bg-stone-brand px-5 py-2 text-xs font-semibold uppercase tracking-widest text-obsidian"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProject(project)}
                  data-cursor="hover"
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-brand/15 bg-obsidian-elevated/45 transition-all duration-500 hover:-translate-y-1 hover:border-stone-brand/45 hover:bg-obsidian-elevated"
                >
                  {/* Visual Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian-deep">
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
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />

                    {/* Top badges */}
                    <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-stone-brand/30 bg-obsidian/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-brand backdrop-blur-md">
                        {project.classification}
                      </span>
                      <span className="rounded-full bg-stone-brand/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-obsidian backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-stone-soft">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-stone-muted">
                            {project.subtitle}
                          </p>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-brand/20 text-stone-brand transition-all duration-300 group-hover:rotate-12 group-hover:bg-stone-brand group-hover:text-obsidian">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-stone-brand/75">
                        {project.description}
                      </p>
                    </div>

                    {/* Stack + Action */}
                    <div className="mt-6 space-y-4 border-t border-stone-brand/15 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-stone-brand/15 bg-obsidian-deep/70 px-2.5 py-1 text-[11px] font-medium text-stone-brand/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-soft transition-opacity hover:opacity-75"
                      >
                        <span>View Project Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-stone-brand/20 bg-obsidian text-stone-brand shadow-darkGlow"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-stone-brand/30 bg-obsidian/80 text-stone-brand backdrop-blur-md transition-colors hover:bg-stone-brand hover:text-obsidian"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-obsidian-deep">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-stone-brand px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian">
                    {selectedProject.classification}
                  </span>
                  <span className="rounded-full border border-stone-brand/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-brand">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full border border-stone-brand/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-stone-muted">
                    {selectedProject.yearTag}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-stone-soft sm:text-4xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-stone-muted">
                  {selectedProject.subtitle}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-stone-brand/80 sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-7 border-t border-stone-brand/15 pt-6">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-stone-muted">
                    Architecture &amp; Key Highlights
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {selectedProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-sm text-stone-brand/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-stone-brand" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-stone-brand/15 pt-6">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-stone-muted">
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-stone-brand/20 bg-obsidian-elevated px-3 py-1.5 text-xs font-medium text-stone-brand"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-stone-brand/15 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const project = selectedProject;
                      setSelectedProject(null);
                      onEnquireSimilar(project);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-stone-brand px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-stone-soft"
                  >
                    <span>Build Something Similar</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  {selectedProject.projectUrl && (
                    <a
                      href={selectedProject.projectUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-stone-brand/30 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-soft transition-colors hover:bg-stone-brand/10"
                    >
                      <span>Open Live Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-stone-brand/25 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-stone-brand transition-colors hover:bg-stone-brand/10"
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
