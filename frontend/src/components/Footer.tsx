import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Lock } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { LegalModal, type LegalDocType } from './LegalModal';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin }) => {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <footer className="bg-obsidian-deep px-6 pb-10 pt-20 text-stone-brand sm:px-10 md:px-14 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-stone-brand/15 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-4 text-left"
              aria-label="Back to top"
            >
              <img
                src="/assets/nslab-lockup-light.png"
                alt="NS' Lab — Innovation Has No Limits."
                className="h-24 w-auto object-contain"
              />
            </button>
            <p className="mt-6 font-display text-lg font-semibold text-stone-soft">
              {SITE_CONFIG.officialSlogan}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-brand/65">
              {SITE_CONFIG.closingMessage} Software engineering, mobile apps, AI analytics, digital
              marketing, creative production &amp; academic innovation.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-stone-muted">
              Navigation
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-stone-brand/75 transition-colors hover:text-stone-soft"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="text-stone-brand/75 transition-colors hover:text-stone-soft"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="text-stone-brand/75 transition-colors hover:text-stone-soft"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Social Column (Configurable Placeholders) */}
          <div className="lg:col-span-4">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-stone-muted">
              Social Channels
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:max-w-[240px]">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex flex-col overflow-hidden rounded-2xl border border-stone-brand/20 bg-obsidian p-3.5 transition-all duration-300 hover:border-stone-brand/55 hover:bg-obsidian-elevated"
                >
                  <div className="overflow-hidden rounded-xl bg-[#F2F1EE] p-2.5">
                    <img
                      src={social.qrImage}
                      alt={`${social.label} QR code for ${social.handle}`}
                      loading="lazy"
                      className="mx-auto h-auto w-full max-w-[168px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <div>
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-stone-soft">
                        {social.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-stone-muted">{social.handle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-stone-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-stone-muted">{SITE_CONFIG.copyright}</p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-brand/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-muted transition-colors hover:border-stone-brand/50 hover:text-stone-soft"
            >
              <Lock className="h-3 w-3" />
              <span>Admin Panel</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 rounded-full border border-stone-brand/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
};
