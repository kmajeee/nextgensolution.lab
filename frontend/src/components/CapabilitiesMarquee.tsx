import React from 'react';

const ITEMS = [
  'Software Development',
  'Mobile Applications',
  'AI & Business Analytics',
  'Digital Marketing',
  'Social Media Management',
  'Creative & Content Studio',
  'College Management Systems',
  'Academic Projects — All Years',
  'Innovation Has No Limits.',
];

export const CapabilitiesMarquee: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-stone-brand/15 bg-obsidian-deep py-4 text-stone-brand"
      aria-label="NS Lab Core Capabilities"
    >
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-xs font-medium uppercase tracking-[0.26em] text-stone-brand/90 sm:text-sm">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 rotate-45 border border-stone-brand/50"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
