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
    <footer className="border-t border-white/10 bg-[#222222] px-5 pb-8 pt-12 text-white sm:px-10 sm:pb-10 sm:pt-20 md:px-14 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 border-b border-white/10 pb-10 sm:gap-12 sm:pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-4 text-left"
              aria-label="Back to top"
            >
                <img
                  src="/assets/nslab-lockup-white.png"
                  alt="NS' Lab — Innovation Has No Limits."
                  className="h-16 w-auto object-contain sm:h-24"
                />
            </button>
            <p className="text-gradient-ns mt-6 font-display text-lg font-semibold">
              {SITE_CONFIG.officialSlogan}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#A3A29E]">
              {SITE_CONFIG.closingMessage} Software engineering, mobile apps, AI analytics, digital
              marketing, creative production &amp; academic innovation.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1 lg:col-span-3">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DBDAD7] sm:text-xs sm:tracking-[0.26em]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px] sm:mt-5 sm:space-y-3 sm:text-sm">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#A3A29E] transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="text-[#A3A29E] transition-colors hover:text-white"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="text-[#A3A29E] transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Instagram QR Social Column */}
          <div className="col-span-1 lg:col-span-4">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DBDAD7] sm:text-xs sm:tracking-[0.26em]">
              Social Channels
            </p>
            <div className="mt-4 flex w-full max-w-[165px] flex-col gap-3 sm:mt-5 sm:max-w-[240px]">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="pin-card group flex flex-col overflow-hidden rounded-2xl p-2.5 sm:p-3.5"
                >
                  <div className="overflow-hidden rounded-xl bg-white p-1.5 sm:p-2.5">
                    <img
                      src={social.qrImage}
                      alt={`${social.label} QR code for ${social.handle}`}
                      loading="lazy"
                      className="mx-auto h-auto w-full max-w-[168px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-1 px-0.5 sm:mt-3 sm:px-1">
                    <div className="min-w-0">
                      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-white sm:text-xs sm:tracking-[0.16em]">
                        {social.label}
                      </p>
                      <p className="mt-0.5 truncate text-[9.5px] text-[#A3A29E] sm:text-[11px]">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#DBDAD7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#A3A29E]">{SITE_CONFIG.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1B1B1B] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#A3A29E] transition-colors hover:border-[#DBDAD7] hover:text-white"
            >
              <Lock className="h-3 w-3 text-[#DBDAD7]" />
              <span>Admin Panel</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1B1B1B] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-[#DBDAD7] hover:text-[#DBDAD7]"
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
