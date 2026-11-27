import React from 'react';
import { motion } from 'framer-motion';
import { DEMO_TESTIMONIALS } from '../data/studioData';
import { Quote, Info } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              06
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              ENDORSEMENTS // COLLABORATOR ARCHIVE
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal border border-gridline font-mono text-[11px] text-acid uppercase">
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>EDITORIAL DEMO CONTENT // CLEARLY IDENTIFIED SAMPLES</span>
          </div>
        </div>

        {/* Exact Required Title: "GOOD SOUND. REAL CONNECTIONS." */}
        <div className="max-w-3xl mb-16">
          <h2
            id="testimonials-heading"
            className="font-display font-extrabold text-4xl sm:text-6xl xl:text-7xl text-bone uppercase tracking-tight leading-[0.92]"
          >
            GOOD SOUND. <span className="text-acid block sm:inline">REAL CONNECTIONS.</span>
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base text-ash">
            Perspective from artists, creative directors, and producers across our London, Berlin,
            and New York studio residences. (Demonstration editorial blocks shown below).
          </p>
        </div>

        {/* 3 Editorial Demonstration Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {DEMO_TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="bg-charcoal border border-gridline p-8 sm:p-10 flex flex-col justify-between relative group hover:border-acid/60 transition-colors"
            >
              <div>
                {/* Explicit Demo Identification Badge (per prompt policy) */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-gridline">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-acid uppercase px-2 py-0.5 bg-obsidian border border-gridline">
                    {item.demoLabel}
                  </span>
                  <Quote className="w-5 h-5 text-slate group-hover:text-acid transition-colors" aria-hidden="true" />
                </div>

                <p className="font-sans text-base sm:text-lg text-bone leading-relaxed font-light">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-8 pt-6 border-t border-gridline">
                <div className="font-display text-base font-bold text-bone uppercase">
                  {item.authorRole}
                </div>
                <div className="font-mono text-xs text-acid mt-0.5">{item.organizationType}</div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate uppercase">
                  <span>{item.projectReference}</span>
                  <span>{item.location}</span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

