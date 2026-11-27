import React from 'react';
import { Disc3, Radio, Activity, Sparkles } from 'lucide-react';

interface MarqueeTickerProps {
  variant?: 'acid' | 'dark';
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({ variant = 'dark' }) => {
  const items = [
    'MUSIC PRODUCTION',
    'SONIC IDENTITY',
    'CULTURE & CREATION',
    'ANALOG MASTERING',
    'SPATIAL AUDIO 7.1.4',
    'ORIGINAL SCORES',
    'LONDON · BERLIN · NEW YORK',
    'MODULAR SYNTHESIS',
  ];

  const isAcid = variant === 'acid';

  return (
    <div
      aria-label="Studio disciplines ticker"
      className={`relative overflow-hidden border-y border-gridline py-3.5 select-none ${
        isAcid ? 'bg-acid text-obsidian' : 'bg-charcoal/90 text-bone'
      }`}
    >
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center">
            {items.map((text, idx) => (
              <div key={`${dupIndex}-${idx}`} className="flex items-center">
                <span className="px-6 font-display text-sm md:text-base font-extrabold tracking-[0.22em] uppercase">
                  {text}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex items-center justify-center ${
                    isAcid ? 'text-obsidian' : 'text-acid'
                  }`}
                >
                  {idx % 4 === 0 && <Activity className="w-4 h-4" />}
                  {idx % 4 === 1 && <Disc3 className="w-4 h-4" />}
                  {idx % 4 === 2 && <Radio className="w-4 h-4" />}
                  {idx % 4 === 3 && <Sparkles className="w-4 h-4" />}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

