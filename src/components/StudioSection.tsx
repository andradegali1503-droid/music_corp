import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { STUDIO_GEAR_DATA, StudioGearItem } from '../data/studioData';
import { Sliders, Cpu, CheckCircle2, Maximize2, X } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const StudioSection: React.FC = () => {
  const [activeRoomFilter, setActiveRoomFilter] = useState<string>('ALL');
  const [inspectedGear, setInspectedGear] = useState<StudioGearItem | null>(null);

  const filters = [
    { id: 'ALL', label: 'ALL EQUIPMENT (06)' },
    { id: 'CONSOLES & OUTBOARD', label: 'CONSOLES & HARDWARE' },
    { id: 'SYNTHS & MICS', label: 'SYNTHS & MICROPHONES' },
    { id: 'ROOMS & MONITORS', label: 'LIVE ROOM & MONITORS' },
  ];

  const filteredGear = STUDIO_GEAR_DATA.filter((item) => {
    if (activeRoomFilter === 'ALL') return true;
    if (activeRoomFilter === 'CONSOLES & OUTBOARD') {
      return item.id === 'consoles' || item.id === 'hardware';
    }
    if (activeRoomFilter === 'SYNTHS & MICS') {
      return item.id === 'synths' || item.id === 'microphones';
    }
    return item.id === 'monitors' || item.id === 'liveroom';
  });

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              04
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              THE STUDIO // ARCHITECTURAL ACOUSTICS &amp; HARDWARE
            </span>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-slate uppercase">
            ANALOG CONSOLES · SYNTHESIZERS · LIVE TRACKING HALL
          </span>
        </div>

        {/* Title & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            {/* Exact Required Title: "WHERE IDEAS BECOME SOUND." */}
            <h2
              id="studio-heading"
              className="font-display font-extrabold text-4xl sm:text-6xl xl:text-7xl text-bone uppercase tracking-tight leading-[0.92]"
            >
              WHERE IDEAS <span className="text-acid block sm:inline">BECOME SOUND.</span>
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-ash max-w-2xl">
              Floating room-within-a-room acoustic sanctuaries equipped with discrete Class-A mixing
              consoles, rare modular synthesizers, vintage tube microphones, and phase-coherent
              monitoring.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter studio hardware">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveRoomFilter(f.id);
                  soundEngine.playUiClick(640);
                }}
                className={`min-h-[44px] px-4 py-2 font-mono text-xs tracking-[0.15em] uppercase border transition-all cursor-pointer ${
                  activeRoomFilter === f.id
                    ? 'bg-bone text-obsidian border-bone font-bold'
                    : 'bg-charcoal text-ash border-gridline hover:border-acid/60 hover:text-bone'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Immersive Asymmetric Hardware & Space Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredGear.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className={`${item.colSpan} group relative bg-charcoal border border-gridline hover:border-acid transition-all overflow-hidden flex flex-col justify-between`}
            >
              {/* Top Photographic Frame */}
              <div className="relative h-64 sm:h-80 overflow-hidden bg-obsidian border-b border-gridline">
                <img
                  src={item.image}
                  alt={`${item.category} - ${item.title}`}
                  loading="lazy"
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="bg-obsidian/90 border border-gridline px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-acid uppercase">
                    {item.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setInspectedGear(item);
                      soundEngine.playUiClick(820);
                    }}
                    aria-label={`Inspect technical specifications for ${item.title}`}
                    data-cursor="SPECS"
                    className="min-w-[40px] min-h-[40px] bg-obsidian/90 border border-gridline hover:border-acid text-bone hover:text-acid flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Required Category Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-acid uppercase block">
                      {item.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-bone uppercase mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Technical Specs Footer */}
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-charcoal">
                <div className="space-y-2">
                  <p className="font-sans text-xs sm:text-sm text-ash">{item.subtitle}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-obsidian border border-gridline font-mono text-[11px] text-bone"
                      >
                        <CheckCircle2 className="w-3 h-3 text-acid" aria-hidden="true" />
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="font-mono text-[10px] tracking-[0.18em] text-slate uppercase sm:text-right shrink-0">
                  <div className="text-acid flex items-center sm:justify-end gap-1">
                    <Sliders className="w-3 h-3" aria-hidden="true" />
                    <span>CALIBRATED</span>
                  </div>
                  <div className="mt-1">{item.room}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Hardware Technical Inspection Modal */}
      {inspectedGear && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gear-modal-title"
          className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setInspectedGear(null)}
        >
          <div
            className="bg-charcoal border border-acid max-w-2xl w-full p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-gridline">
              <div className="flex items-center gap-2 font-mono text-xs text-acid uppercase tracking-widest">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>{inspectedGear.code} // TECHNICAL SCHEMATIC</span>
              </div>
              <button
                type="button"
                onClick={() => setInspectedGear(null)}
                aria-label="Close hardware specification dialog"
                className="min-w-[44px] min-h-[44px] border border-gridline hover:border-acid text-bone flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={inspectedGear.image}
              alt={inspectedGear.title}
              className="w-full h-64 object-cover border border-gridline mb-6"
            />

            <span className="font-mono text-xs text-acid uppercase tracking-widest">
              {inspectedGear.category} · {inspectedGear.room}
            </span>
            <h3
              id="gear-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-bone uppercase mt-1"
            >
              {inspectedGear.title}
            </h3>
            <p className="font-sans text-sm text-ash mt-2">{inspectedGear.subtitle}</p>

            <div className="mt-6 pt-4 border-t border-gridline space-y-2">
              <div className="font-mono text-xs text-slate uppercase">SIGNAL CHAIN INVENTORY:</div>
              {inspectedGear.specs.map((s) => (
                <div key={s} className="font-mono text-xs text-bone flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-acid" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

