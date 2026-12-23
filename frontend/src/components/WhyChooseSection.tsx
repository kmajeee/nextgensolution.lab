import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/process';

const icons = [Lightbulb, Layers, Target, TrendingUp];

export const WhyChooseSection: React.FC = () => {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-stone-brand px-6 py-24 text-obsidian sm:px-10 md:px-14 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-obsidian/15 pb-10 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-obsidian-muted">
              03 — Principles
            </p>
            <h2
              id="why-heading"
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold uppercase leading-[0.98] tracking-editorial text-obsidian"
            >
              Why NS Lab?
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-obsidian-muted">
            Built as a focused, multidisciplinary partner for ambitious products, brand presence and
            academic innovation.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-obsidian/15 bg-obsidian/15 md:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.14 }}
                transition={{ delay: idx * 0.08, duration: 0.55 }}
                className="group flex flex-col justify-between bg-stone-soft p-8 transition-colors duration-300 hover:bg-obsidian hover:text-stone-brand"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold tracking-[0.24em] text-obsidian-muted transition-colors group-hover:text-stone-muted">
                    {item.number}
                  </span>
                  <Icon
                    className="h-5 w-5 text-obsidian transition-all duration-300 group-hover:scale-110 group-hover:text-stone-brand"
                    strokeWidth={1.7}
                  />
                </div>

                <div className="mt-12">
                  <h3 className="font-display text-xl font-bold uppercase leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-obsidian-muted transition-colors group-hover:text-stone-brand/75">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
