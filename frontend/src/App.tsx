import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CapabilitiesMarquee } from './components/CapabilitiesMarquee';
import { ServicesSection } from './components/ServicesSection';
import { InnovationLabSection } from './components/InnovationLabSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { FinalCTA } from './components/FinalCTA';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminPanelModal } from './components/AdminPanelModal';
import { CinematicScroll3D } from './components/CinematicScroll3D';
import { SITE_CONFIG } from './config/site';
import { PROJECTS_DATA, type ProjectItem } from './data/projects';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['home', 'services', 'about', 'projects', 'contact'];

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedService, setPreselectedService] = useState<string | undefined>();
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>();
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS_DATA);
  const [adminOpen, setAdminOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Fetch authoritative project list from MongoDB / API (always fresh, no cache)
  const refreshProjects = useCallback(async () => {
    try {
      const res = await fetch(`${SITE_CONFIG.apiBaseUrl}/api/projects?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = (await res.json()) as { projects?: ProjectItem[] };
      if (Array.isArray(data?.projects)) {
        setProjects(data.projects);
      }
    } catch {
      // Keep current projects if backend is temporarily unreachable
    }
  }, []);

  // Load on mount and whenever user returns to the tab
  useEffect(() => {
    refreshProjects();
    const onFocus = () => refreshProjects();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [refreshProjects]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Single synchronized clock: Lenis feeds GSAP ScrollTrigger on every frame
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Keep ScrollTrigger measurements accurate after preloader finishes or projects change
  useEffect(() => {
    if (!preloaderDone) return;
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [preloaderDone, projects.length]);

  // Track active nav section with IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSection(sectionId);
  }, []);

  const handleSelectServiceForContact = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      setPreselectedNote(`Interested in ${serviceName} for our upcoming initiative. `);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleEnquireSimilar = useCallback(
    (project: ProjectItem) => {
      const mappedService =
        project.category === 'Mobile Applications'
          ? 'Mobile Application Development'
          : project.category === 'AI & Machine Learning'
            ? 'AI & Data Analytics'
            : project.category === 'Education Technology'
              ? 'College Management Software'
              : project.category === 'IoT & Automation'
                ? 'Academic Project Development'
                : 'Website Development';
      setPreselectedService(mappedService);
      setPreselectedNote(
        `I would like to explore building a project similar to ${project.title} (${project.subtitle}). `
      );
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="noise-overlay min-h-screen overflow-x-clip bg-[#222222] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#DBDAD7] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#222222]"
        >
          Skip to main content
        </a>

        <Preloader onComplete={() => setPreloaderDone(true)} />
        <ScrollProgress />
        <CustomCursor />
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content">
          <div data-cinema="home" className="cinema-stage">
            <Hero onNavigate={handleNavigate} ready={preloaderDone} />
          </div>
          <CapabilitiesMarquee />
          <ServicesSection onSelectServiceForContact={handleSelectServiceForContact} />
          <div data-cinema="lab" className="cinema-stage">
            <InnovationLabSection />
          </div>
          <AboutSection />
          <div data-cinema="why" className="cinema-stage">
            <WhyChooseSection />
          </div>
          <ProjectsSection
            onEnquireSimilar={handleEnquireSimilar}
            projects={projects}
          />
          <ProcessSection />
          <div data-cinema="cta" className="cinema-stage">
            <FinalCTA onNavigate={handleNavigate} />
          </div>
          <ContactSection
            preselectedService={preselectedService}
            preselectedNote={preselectedNote}
          />
        </main>
        <CinematicScroll3D />

        <Footer onNavigate={handleNavigate} onOpenAdmin={() => setAdminOpen(true)} />
        <AdminPanelModal
          open={adminOpen}
          onClose={() => {
            setAdminOpen(false);
            refreshProjects();
          }}
          onViewProjects={() => {
            setAdminOpen(false);
            refreshProjects();
            window.setTimeout(() => handleNavigate('projects'), 120);
          }}
          projects={projects}
          onProjectsChange={setProjects}
          onRefreshProjects={refreshProjects}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
