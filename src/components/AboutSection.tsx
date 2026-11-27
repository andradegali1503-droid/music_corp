import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Compass, Waves, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      code: 'LOC // 01',
      city: 'LONDON — SOHO',
      focus: 'Analog Mixing, Live Chamber Tracking & Artist Development',
      spec: 'SSL 4048 G+ / Steinway Live Hall',
    },
    {
      code: 'LOC // 02',
      city: 'BERLIN — KREUZBERG',
      focus: 'Modular Synthesis, Underground Electronic Production & Tape Mastering',
      spec: 'Buchla 200e / Ampex ATR-102',
    },
    {
      code: 'LOC // 03',
      city: 'NEW YORK — TRIBECA',
      focus: 'Sonic Branding, Spatial Dolby Atmos 7.1.4 & Film Scoring',
      spec: 'PMC QB1-A / Spatial Projection Room',
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Editorial Section Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              01
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              MANIFESTO // THE ARCHITECTURE OF SOUND
            </span>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-slate uppercase">
            EST. 2018 · INDEPENDENT CREATIVE SOUND HOUSE
          </span>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left 7 Columns: Editorial Statement + Asymmetric Studio Photography */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
            >
              {/* Exact Title required by prompt */}
              <h2
                id="about-heading"
                className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-bone uppercase tracking-tight leading-[0.95]"
              >
                MORE THAN A STUDIO.{' '}
                <span className="text-acid block sm:inline">A CREATIVE SOUND HOUSE.</span>
              </h2>

              {/* Exact Text required by prompt */}
              <p className="mt-8 font-sans text-lg sm:text-2xl text-bone/90 font-light leading-relaxed max-w-2xl">
                We are an independent music production house focused on creating distinctive sonic
                identities, original music and unforgettable sound experiences.
              </p>

              <p className="mt-6 font-sans text-sm sm:text-base text-ash leading-relaxed max-w-xl">
                Born at the intersection of London’s precision recording heritage, Berlin’s raw
                analog club culture, and New York’s avant-garde creative direction. We reject
                sterile templates—sculpting custom acoustic worlds where voltage, magnetic tape, and
                spatial audio converge.
              </p>
            </motion.div>

            {/* Studio Editorial Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-gridline">
              <div>
                <div className="font-mono text-xs tracking-widest text-slate uppercase">
                  DYNAMIC RANGE
                </div>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-bone mt-1">
                  124<span className="text-acid text-lg ml-1">dB</span>
                </div>
                <div className="font-mono text-[11px] text-ash mt-1">Class-A Analog Signal Path</div>
              </div>
              <div>
                <div className="font-mono text-xs tracking-widest text-slate uppercase">
                  SONIC ARCHIVE
                </div>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-bone mt-1">
                  180<span className="text-acid text-lg ml-1">+</span>
                </div>
                <div className="font-mono text-[11px] text-ash mt-1">Records, Films &amp; Sonic Brands</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-xs tracking-widest text-slate uppercase">
                  SPATIAL FORMAT
                </div>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-bone mt-1">
                  7.1.4<span className="text-signal text-lg ml-1">ATMOS</span>
                </div>
                <div className="font-mono text-[11px] text-ash mt-1">Certified Mastering Rooms</div>
              </div>
            </div>

            {/* Secondary Asymmetric Detail Photograph */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative bg-charcoal border border-gridline p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 overflow-hidden border border-gridline">
                  <img
                    src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=85"
                    alt="Analog modular synthesizer patch cables in Berlin studio"
                    loading="lazy"
                    className="w-full h-44 object-cover filter contrast-125 hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] text-acid uppercase tracking-widest">
                    <Waves className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>TACTILE SONIC CRAFTSMANSHIP</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-bone uppercase">
                    ZERO PRESETS. 100% BESPOKE SIGNAL ARCHITECTURE.
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-ash leading-relaxed">
                    Every project starts with raw voltage, custom microphone placement, or physical
                    acoustic excitation—never stock sample packs.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 5 Columns: Tall Editorial Portrait & Tri-City Hub Breakdown */}
          <div className="lg:col-span-5 space-y-8">
            <motion.figure
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
              className="relative border border-gridline bg-charcoal p-3 group"
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=85"
                  alt="Producer working at an analog mixing console under low studio lighting"
                  loading="lazy"
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />

                {/* Floating Analog Tape Tag */}
                <div className="absolute top-4 left-4 bg-obsidian/90 border border-gridline px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-acid uppercase">
                  FIG 01. // STUDIO A CONSOLE
                </div>

                <figcaption className="absolute bottom-4 left-4 right-4 bg-obsidian/90 backdrop-blur-md border border-gridline p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate uppercase mb-1">
                    <span>ANALOG SUMMING &amp; TAPE SATURATION</span>
                    <span className="text-acid">48 CHANNELS</span>
                  </div>
                  <p className="font-sans text-xs text-bone">
                    Custom discrete console paired with 2-inch magnetic tape machines for unmatched
                    harmonic depth.
                  </p>
                </figcaption>
              </div>
            </motion.figure>

            {/* Tri-City Axis Cards */}
            <div className="bg-charcoal border border-gridline divide-y divide-gridline">
              {pillars.map((hub) => (
                <div
                  key={hub.code}
                  className="p-5 hover:bg-rack transition-colors flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-acid uppercase">
                      <Compass className="w-3 h-3" aria-hidden="true" />
                      <span>{hub.code}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-bone mt-1">{hub.city}</h3>
                    <p className="font-sans text-xs text-ash mt-1">{hub.focus}</p>
                  </div>
                  <span className="font-mono text-[10px] text-slate border border-gridline px-2 py-1 whitespace-nowrap">
                    {hub.spec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

