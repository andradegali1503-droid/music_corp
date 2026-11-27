import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowDownRight, Disc, Sliders, Radio } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/studioData';
import { soundEngine } from '../utils/soundEngine';

interface HeroSectionProps {
  isPlaying: boolean;
  activeTrackId: string | null;
  onPlayFeatured: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isPlaying,
  activeTrackId,
  onPlayFeatured,
}) => {
  const featuredTrack = PORTFOLIO_PROJECTS.find((p) => p.id === activeTrackId) || PORTFOLIO_PROJECTS[0];

  const heroBars = [
    34, 62, 45, 88, 72, 95, 51, 39, 78, 92, 64, 48, 84, 70, 55, 91, 76, 42, 68, 86, 53, 37, 74, 89,
    61, 44, 79, 65, 49, 82, 58, 36,
  ];

  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 pb-10 border-b border-gridline"
    >
      {/* Background Cinematic Studio Loop Video + Multi-Layer Dark Overlays */}
      <div className="absolute inset-0 z-0 bg-obsidian">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1920&q=85"
          className="w-full h-full object-cover opacity-40 scale-105 filter contrast-125 saturate-50"
          aria-hidden="true"
        >
          {/* High-reliability royalty-free studio mixing console / sound waves video fallback */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-sound-mixer-in-a-recording-studio-41763-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Deep Editorial Gradient & Radial Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/55 to-transparent" />
        <div className="absolute inset-0 studio-grid-bg opacity-65" />
      </div>

      {/* Top Technical Telemetry Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-gridline/80 font-mono text-[11px] tracking-[0.18em] text-slate uppercase">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-signal rounded-full animate-pulse" />
            <span>MASTER BUS // -0.2 dBFS</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-acid" aria-hidden="true" />
            <span>SSL 4048 G+ / BUCHLA 200E</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-acid" aria-hidden="true" />
            <span>DOLBY ATMOS 7.1.4 CERTIFIED</span>
          </div>
          <div className="text-right text-bone">
            <span>51.5072° N · 52.5200° N · 40.7128° N</span>
          </div>
        </div>
      </div>

      {/* Center Editorial Composition */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 my-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left 8 Columns: Monumental Headline & CTAs */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-3.5 py-1.5 mb-6 bg-charcoal/90 border border-gridline"
            >
              <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-acid uppercase">
                00 // CREATIVE SOUND HOUSE
              </span>
              <span className="text-gridline">|</span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-ash uppercase">
                LONDON · BERLIN · NEW YORK
              </span>
            </motion.div>

            {/* Monumental Headline required by prompt: "WE MAKE SOUND INTO IDENTITY." */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold uppercase tracking-tight text-bone text-[2.85rem] sm:text-6xl md:text-7xl xl:text-[5.6rem] leading-[0.92]"
            >
              <span className="block">WE MAKE SOUND</span>
              <span className="block mt-1 sm:mt-2">
                INTO{' '}
                <span className="text-acid underline decoration-gridline decoration-2 underline-offset-8">
                  IDENTITY.
                </span>
              </span>
            </motion.h1>

            {/* Required Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-2xl font-sans text-base sm:text-lg md:text-xl text-ash font-light leading-relaxed"
            >
              Music production, sound design and creative direction for artists, brands and the next
              generation of sound.
            </motion.p>

            {/* Required Buttons: EXPLORE OUR WORK & LET'S CREATE SOMETHING */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#work"
                onClick={() => soundEngine.playUiClick(880)}
                data-cursor="EXPLORE"
                className="group min-h-[52px] px-7 py-4 bg-acid text-obsidian font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase inline-flex items-center gap-3 hover:bg-bone transition-all cursor-pointer"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                onClick={() => soundEngine.playUiClick(660)}
                data-cursor="CREATE"
                className="group min-h-[52px] px-7 py-4 bg-charcoal/80 hover:bg-rack text-bone border border-bone/30 hover:border-acid font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase inline-flex items-center gap-3 transition-all cursor-pointer"
              >
                <span>LET'S CREATE SOMETHING</span>
                <span className="w-2 h-2 rounded-full bg-acid group-hover:scale-125 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right 4 Columns: Live Interactive Studio Reel & Waveform Module */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-charcoal/90 backdrop-blur-md border border-gridline p-6 relative"
          >
            {/* Corner Crosshairs */}
            <span className="absolute -top-1.5 -left-1.5 font-mono text-xs text-acid select-none">+</span>
            <span className="absolute -top-1.5 -right-1.5 font-mono text-xs text-acid select-none">+</span>
            <span className="absolute -bottom-1.5 -left-1.5 font-mono text-xs text-acid select-none">+</span>
            <span className="absolute -bottom-1.5 -right-1.5 font-mono text-xs text-acid select-none">+</span>

            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gridline">
              <div className="flex items-center gap-2">
                <Disc
                  className={`w-4 h-4 text-acid ${isPlaying ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] tracking-[0.2em] text-bone uppercase">
                  STUDIO REEL // LIVE STEM
                </span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 bg-obsidian border border-gridline text-acid">
                {featuredTrack.bpm} BPM · {featuredTrack.keySignature}
              </span>
            </div>

            <div className="mb-4">
              <div className="font-mono text-[10px] tracking-[0.18em] text-slate uppercase">
                {featuredTrack.catalogNo} — {featuredTrack.location}
              </div>
              <div className="font-display text-xl font-bold text-bone tracking-wide mt-0.5">
                {featuredTrack.title}
              </div>
              <div className="font-sans text-xs text-ash mt-0.5">{featuredTrack.artistOrClient}</div>
            </div>

            {/* Interactive Oscilloscope / Audio Wave Graphic */}
            <div
              onClick={onPlayFeatured}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPlayFeatured();
                }
              }}
              aria-label={`Toggle audio preview for ${featuredTrack.title}`}
              data-cursor={isPlaying ? 'PAUSE' : 'PLAY'}
              className="group cursor-pointer bg-obsidian/90 border border-gridline hover:border-acid/60 p-4 transition-colors"
            >
              <div className="flex items-end justify-between gap-[3px] h-14">
                {heroBars.map((height, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${height}%` }}
                    className={`flex-1 transition-all duration-300 ${
                      isPlaying
                        ? idx % 3 === 0
                          ? 'bg-acid animate-eq-1'
                          : idx % 2 === 0
                          ? 'bg-bone animate-eq-2'
                          : 'bg-signal animate-eq-3'
                        : 'bg-slate/40 group-hover:bg-acid/70'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-gridline/60 flex items-center justify-between font-mono text-[10px] text-slate">
                <span>00:00.00</span>
                <span className="text-acid uppercase">
                  {isPlaying ? '● TRANSMITTING 48KHZ DSP' : 'CLICK WAVEFORM TO SYNTHESIZE'}
                </span>
                <span>02:44.00</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onPlayFeatured}
              className="mt-4 w-full min-h-[44px] bg-rack hover:bg-acid hover:text-obsidian text-bone border border-gridline font-mono text-xs font-bold tracking-[0.18em] uppercase flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>PAUSE STUDIO STEM</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>AUDITION MASTER REEL</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Frequency Scale */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-6 border-t border-gridline/70 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.2em] text-slate">
          <span>20Hz</span>
          <span className="w-12 h-[1px] bg-gridline" />
          <span>250Hz</span>
          <span className="w-12 h-[1px] bg-gridline hidden sm:inline-block" />
          <span className="hidden sm:inline">1kHz</span>
          <span className="w-12 h-[1px] bg-gridline hidden md:inline-block" />
          <span className="hidden md:inline">8kHz</span>
          <span className="w-12 h-[1px] bg-gridline" />
          <span className="text-acid">20kHz</span>
        </div>

        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="group inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-bone hover:text-acid uppercase transition-colors cursor-pointer"
        >
          <span>SCROLL TO ENTER</span>
          <span className="w-7 h-7 border border-gridline group-hover:border-acid flex items-center justify-center">
            <ArrowDownRight className="w-3.5 h-3.5 text-acid group-hover:translate-y-0.5 transition-transform" />
          </span>
        </a>
      </div>
    </section>
  );
};

