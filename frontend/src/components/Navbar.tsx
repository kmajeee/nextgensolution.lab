import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-10">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'glass-obsidian text-stone-brand shadow-darkGlow'
              : 'bg-stone-brand/60 text-obsidian backdrop-blur-md border border-obsidian/10'
          }`}
        >
          {/* Left: Official NS' Lab Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 rounded-full py-1 pr-2 text-left transition-transform duration-300 hover:scale-[1.03]"
            aria-label="NS Lab — Back to top"
          >
            <img
              src={scrolled ? '/assets/nslab-mark-light.png' : '/assets/nslab-mark-dark.png'}
              alt="NS' Lab logo"
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:-rotate-2 sm:h-8"
            />
            <span className="hidden font-display text-xs font-semibold uppercase tracking-[0.18em] sm:inline-block">
              NS Lab
            </span>
          </button>

          {/* Center: Desktop Nav Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 ${
                      scrolled
                        ? isActive
                          ? 'text-obsidian'
                          : 'text-stone-brand/80 hover:text-stone-brand'
                        : isActive
                          ? 'text-stone-brand'
                          : 'text-obsidian/75 hover:text-obsidian'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          scrolled ? 'bg-stone-brand' : 'bg-obsidian'
                        }`}
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Let's Talk CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <MagneticButton
                onClick={() => handleNavClick('contact')}
                strength={0.22}
                className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  scrolled
                    ? 'bg-stone-brand text-obsidian hover:bg-stone-soft'
                    : 'bg-obsidian text-stone-brand hover:bg-obsidian-elevated'
                }`}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors md:hidden ${
                scrolled
                  ? 'bg-stone-brand/15 text-stone-brand hover:bg-stone-brand/25'
                  : 'bg-obsidian/10 text-obsidian hover:bg-obsidian/20'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-28 text-stone-brand md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {SITE_CONFIG.navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between border-b border-stone-brand/15 py-4 text-left font-display text-3xl font-medium tracking-tight transition-colors ${
                      isActive ? 'text-stone-soft' : 'text-stone-brand/65 hover:text-stone-brand'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-widest text-stone-muted">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="space-y-6">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-brand py-4 font-display text-sm font-semibold uppercase tracking-widest text-obsidian transition-transform active:scale-[0.98]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between border-t border-stone-brand/15 pt-5">
                <img
                  src="/assets/nslab-mark-light.png"
                  alt="NS' Lab"
                  className="h-8 w-auto opacity-90"
                />
                <span className="text-xs tracking-wider text-stone-muted">
                  {SITE_CONFIG.officialSlogan}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
