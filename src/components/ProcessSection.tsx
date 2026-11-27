import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/studioData';
import { Activity, ArrowRight } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const ProcessSection: React.FC = () => {
  const [activePhase, setActivePhase] = useState<number>(0);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              05
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              METHODOLOGY // THE SIGNAL FLOW
            </span>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-slate uppercase">
            01 DISCOVER → 02 CREATE → 03 PRODUCE → 04 DELIVER
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-8">
            <h2
              id="process-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-bone uppercase tracking-tight leading-[0.94]"
            >
              OUR PROCESS. <span className="text-acid">ARCHITECTED FOR IMPACT.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-sans text-sm sm:text-base text-ash">
              A disciplined four-stage production pipeline designed to take raw artistic intuition
              to broadcast, theatrical, and vinyl release.
            </p>
          </div>
        </div>

        {/* 4-Step Signal Chain Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = activePhase === index;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                onMouseEnter={() => {
                  setActivePhase(index);
                  soundEngine.playUiClick(580 + index * 120);
                }}
                onClick={() => {
                  setActivePhase(index);
                  soundEngine.playUiClick(580 + index * 120);
                }}
                className={`group relative border p-7 sm:p-8 flex flex-col justify-between transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rack border-acid'
                    : 'bg-charcoal border-gridline hover:border-bone/40'
                }`}
              >
                {/* Top Phase Indicator */}
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 mb-6 border-b border-gridline">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 ${
                        isActive ? 'bg-acid text-obsidian' : 'bg-obsidian text-acid border border-gridline'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-slate uppercase">
                      {step.durationSpec}
                    </span>
                  </div>

                  {/* Step Title: 01 — DISCOVER, 02 — CREATE, 03 — PRODUCE, 04 — DELIVER */}
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-bone uppercase tracking-tight">
                    {step.number} — {step.title}
                  </h3>

                  <div className="font-mono text-[11px] text-acid tracking-[0.16em] uppercase mt-1">
                    {step.subtitle}
                  </div>

                  {/* Exact Required Step Description */}
                  <p className="mt-4 font-sans text-sm sm:text-base text-bone/90 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Technical Milestone */}
                <div className="mt-8 pt-5 border-t border-gridline">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-slate uppercase mb-2">
                    <Activity className="w-3.5 h-3.5 text-acid" aria-hidden="true" />
                    <span>SIGNAL DELIVERABLE</span>
                  </div>
                  <p className="font-mono text-xs text-ash leading-relaxed">
                    {step.technicalMilestone}
                  </p>
                </div>

                {/* Connector Arrow on Desktop */}
                {index < 3 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-obsidian border border-gridline items-center justify-center text-acid"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

