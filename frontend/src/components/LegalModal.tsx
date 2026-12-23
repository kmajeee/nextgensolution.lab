import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ activeDoc, onClose }) => {
  return (
    <AnimatePresence>
      {activeDoc && (
        <motion.div
          key="legal-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-brand/20 bg-obsidian p-7 text-stone-brand sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal document"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-stone-brand/25 text-stone-brand transition-colors hover:bg-stone-brand hover:text-obsidian"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-stone-muted">
              NS Lab Legal
            </p>
            <h3
              id="legal-modal-title"
              className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-stone-soft sm:text-3xl"
            >
              {activeDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>

            {activeDoc === 'privacy' ? (
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-brand/80">
                <p>
                  NS Lab collects contact details submitted through our enquiry form (name, email,
                  phone number, optional organization, selected service, optional budget and project
                  description) solely to respond to your project inquiry.
                </p>
                <p>
                  Submitted enquiries are validated on both client and server, protected by basic
                  rate limiting and stored securely in MongoDB when configured. NS Lab does not sell
                  or rent personal contact information to third parties.
                </p>
                <p>
                  For data deletion or correction requests, please contact the official NS Lab
                  administrator email configured on this website.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-brand/80">
                <p>
                  All project concepts, prototypes and academic showcases displayed on this website
                  are presented accurately for informational purposes. Project timelines, scope and
                  deliverables are confirmed individually through written agreement.
                </p>
                <p>
                  Academic project development services are delivered as structured technical
                  mentorship, software engineering assistance and documentation support across all
                  academic years.
                </p>
                <p>
                  Brand assets, the NS&apos; Lab logo and original interface designs belong to NS
                  Lab. © 2026 NS Lab. All Rights Reserved.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-stone-brand px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-stone-soft"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
