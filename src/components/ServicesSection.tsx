import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Volume2, Sparkles } from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../data/studioData';
import { soundEngine } from '../utils/soundEngine';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForInquiry,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>('music-production');

  const renderWaveformGraphic = (service: ServiceItem, isHovered: boolean) => {
    const barCounts = [28, 65, 42, 92, 54, 78, 36, 88, 62, 96, 48, 72, 35, 84, 58, 40];
    return (
      <div
        aria-hidden="true"
        className="flex items-end gap-[3px] h-10 px-3 py-2 bg-obsidian border border-gridline"
      >
        {barCounts.map((val, idx) => {
          const modHeight =
            service.waveformType === 'sine'
              ? 35 + Math.sin(idx * 0.7) * 45
              : service.waveformType === 'saw'
              ? ((idx * 19) % 85) + 15
              : val;
          return (
            <span
              key={idx}
              style={{ height: `${Math.max(18, Math.round(modHeight))}%` }}
              className={`w-1.5 transition-all duration-300 ${
                isHovered
                  ? idx % 3 === 0
                    ? 'bg-acid animate-eq-1'
                    : idx % 2 === 0
                    ? 'bg-bone animate-eq-2'
                    : 'bg-signal animate-eq-3'
                  : 'bg-slate/35'
              }`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              02
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              CAPABILITIES // SONIC DISCIPLINES
            </span>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-slate uppercase">
            01 — 06 FULL-SPECTRUM AUDIO ARCHITECTURE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <h2
              id="services-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-bone uppercase tracking-tight leading-[0.95]"
            >
              PRECISION ENGINEERING.{' '}
              <span className="text-acid block sm:inline">UNCOMPROMISING ARTISTRY.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-sm sm:text-base text-ash leading-relaxed">
              From underground record production and 1/2&quot; analog tape mastering to global sonic
              branding and 7.1.4 spatial installations. Hover or tap any module to audition its
              harmonic signature.
            </p>
          </div>
        </div>

        {/* 6 Interactive Premium Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-gridline border border-gridline">
          {SERVICES_DATA.map((service, index) => {
            const isHovered = hoveredId === service.id;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                onMouseEnter={() => {
                  setHoveredId(service.id);
                  soundEngine.playUiClick(520 + index * 90);
                }}
                className={`group relative p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 ${
                  isHovered ? 'bg-rack' : 'bg-charcoal hover:bg-rack'
                }`}
              >
                {/* Top Accent Line on Hover */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300 ${
                    isHovered ? 'bg-acid opacity-100' : 'opacity-0'
                  }`}
                />

                <div>
                  {/* Service Number & Frequency Range */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className={`font-mono text-sm font-bold tracking-[0.2em] px-2.5 py-1 border transition-colors ${
                        isHovered
                          ? 'bg-acid text-obsidian border-acid'
                          : 'bg-obsidian text-acid border-gridline'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-slate uppercase">
                      {service.freqRange}
                    </span>
                  </div>

                  {/* Service Title (01 — MUSIC PRODUCTION etc.) */}
                  <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-bone uppercase tracking-tight group-hover:text-acid transition-colors">
                    {service.number} — {service.title}
                  </h3>

                  {/* Required Spanish/Editorial Description */}
                  <p className="mt-3 font-sans text-sm sm:text-base text-bone/90 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Deliverables Sub-list */}
                  <ul className="mt-6 space-y-2 border-t border-gridline pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-xs text-ash"
                      >
                        <Sparkles className="w-3 h-3 text-acid shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Visual Sound Element & Direct Booking Trigger */}
                <div className="mt-8 pt-5 border-t border-gridline space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-widest text-slate uppercase">
                      SIGNAL WAVEFORM
                    </span>
                    <button
                      type="button"
                      onClick={() => soundEngine.playUiClick(740 + index * 110)}
                      aria-label={`Audition frequency tone for ${service.title}`}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-acid hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" aria-hidden="true" />
                      <span>TEST TONE</span>
                    </button>
                  </div>

                  {renderWaveformGraphic(service, isHovered)}

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-[10px] text-slate truncate max-w-[65%]">
                      {service.signalSpec}
                    </span>
                    <a
                      href="#contact"
                      onClick={() => {
                        onSelectServiceForInquiry(service.title);
                        soundEngine.playUiClick(880);
                      }}
                      data-cursor="BOOK"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-bone group-hover:text-acid uppercase transition-colors cursor-pointer"
                    >
                      <span>COMMISSION</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

