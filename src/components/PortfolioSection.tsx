import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Disc3, Volume2, Radio, SkipForward } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/studioData';
import { soundEngine, formatAudioTime } from '../utils/soundEngine';

interface PortfolioSectionProps {
  activeTrackId: string | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onPlayProject: (project: PortfolioProject) => void;
  onSeekProject: (project: PortfolioProject, seconds: number) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeTrackId,
  isPlaying,
  currentTime,
  duration,
  onPlayProject,
  onSeekProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [liveSpectrum, setLiveSpectrum] = useState<number[]>([]);

  const categories = [
    'ALL',
    'ORIGINAL SCORE',
    'ALBUM PRODUCTION',
    'AUDIO BRANDING',
    'SPATIAL SOUND DESIGN',
  ];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setLiveSpectrum(soundEngine.getFrequencyBars(28));
    }, 85);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-24 lg:py-36 border-b border-gridline bg-obsidian"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Index Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b border-gridline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 bg-acid text-obsidian tracking-widest">
              03
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-bone uppercase">
              ARCHIVE // INDEPENDENT SONIC CATALOG
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-acid uppercase">
            <Radio className="w-3.5 h-3.5 animate-pulse" aria-hidden="true" />
            <span>REAL-TIME WEB AUDIO SYNTHESIS ENGINE ACTIVE</span>
          </div>
        </div>

        {/* Title & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            {/* Exact Required Title: "SELECTED FREQUENCIES." */}
            <h2
              id="work-heading"
              className="font-display font-extrabold text-4xl sm:text-6xl xl:text-7xl text-bone uppercase tracking-tight leading-[0.9]"
            >
              SELECTED <span className="text-acid">FREQUENCIES.</span>
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-ash max-w-xl">
              Editorial record catalog &amp; commissioned sonic works. Every release below features a
              functional multi-stem Web Audio player—press play or scrub the waveform to audition.
            </p>
          </div>

          {/* Category Filter Pills (WCAG accessible buttons) */}
          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat);
                    soundEngine.playUiClick(700);
                  }}
                  className={`min-h-[44px] px-4 py-2 font-mono text-xs tracking-[0.15em] uppercase border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-acid text-obsidian border-acid font-bold'
                      : 'bg-charcoal text-ash border-gridline hover:border-bone/40 hover:text-bone'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Independent Record Label Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const isCurrentTrack = activeTrackId === project.id;
            const isTrackPlaying = isCurrentTrack && isPlaying;
            const trackTime = isCurrentTrack ? currentTime : 0;
            const trackDuration = isCurrentTrack ? duration : project.preset.duration;
            const progressPercent = Math.min(100, (trackTime / trackDuration) * 100);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className={`group relative border transition-all duration-300 flex flex-col justify-between ${
                  isTrackPlaying
                    ? 'bg-rack border-acid shadow-[0_0_35px_rgba(197,255,54,0.08)]'
                    : 'bg-charcoal border-gridline hover:border-bone/40'
                }`}
              >
                {/* Top Vinyl Record / Catalog Strip */}
                <div className="px-6 py-3.5 border-b border-gridline flex flex-wrap items-center justify-between gap-2 bg-obsidian/60 font-mono text-[11px] tracking-[0.18em]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        isTrackPlaying ? 'bg-acid animate-ping' : 'bg-slate'
                      }`}
                    />
                    <span className="text-bone font-bold">{project.catalogNo}</span>
                    <span className="text-gridline">|</span>
                    <span className="text-acid">{project.category}</span>
                  </div>
                  <div className="text-slate">
                    {project.bpm} BPM · {project.keySignature} · {project.year}
                  </div>
                </div>

                {/* Cover Art + Project Metadata */}
                <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  {/* Album / Release Cover Image with Vinyl Disc Overlay */}
                  <div className="sm:col-span-5 relative aspect-square overflow-hidden border border-gridline bg-obsidian">
                    <img
                      src={project.coverImage}
                      alt={`${project.title} cover artwork`}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        isTrackPlaying
                          ? 'scale-105 filter contrast-125'
                          : 'filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />

                    {/* Floating Center Play Button on Cover */}
                    <button
                      type="button"
                      onClick={() => onPlayProject(project)}
                      data-cursor={isTrackPlaying ? 'PAUSE' : 'LISTEN'}
                      aria-label={
                        isTrackPlaying
                          ? `Pause ${project.title}`
                          : `Play ${project.title} by ${project.artistOrClient}`
                      }
                      className={`absolute inset-0 m-auto w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isTrackPlaying
                          ? 'bg-acid text-obsidian scale-100'
                          : 'bg-obsidian/85 text-bone border border-bone/40 group-hover:bg-acid group-hover:text-obsidian group-hover:border-acid'
                      }`}
                    >
                      {isTrackPlaying ? (
                        <Pause className="w-6 h-6 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </button>

                    {/* Format Badge */}
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 bg-obsidian/90 border border-gridline px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-bone uppercase truncate">
                      {project.formatSpec}
                    </span>
                  </div>

                  {/* Release Details */}
                  <div className="sm:col-span-7 space-y-3">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-acid uppercase">
                      <Disc3
                        className={`w-3.5 h-3.5 ${isTrackPlaying ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{project.location} STUDIO PRESSING</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-bone uppercase tracking-tight leading-none">
                      {project.title}
                    </h3>

                    <div className="font-mono text-xs text-bone/90 tracking-wider uppercase">
                      {project.artistOrClient}
                    </div>

                    <div className="font-sans text-xs sm:text-sm text-acid/90 font-medium">
                      {project.productionType}
                    </div>

                    <p className="font-sans text-xs text-ash leading-relaxed pt-1 border-t border-gridline">
                      {project.editorialNote}
                    </p>
                  </div>
                </div>

                {/* Interactive Functional Audio Player Bar */}
                <div className="px-6 sm:px-8 py-5 bg-obsidian/90 border-t border-gridline space-y-4">
                  {/* Waveform Visualizer & Interactive Scrubbing Bar */}
                  <div className="space-y-2">
                    <div
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickRatio = Math.max(
                          0,
                          Math.min(1, (e.clientX - rect.left) / rect.width)
                        );
                        const targetSec = clickRatio * project.preset.duration;
                        onSeekProject(project, targetSec);
                      }}
                      role="slider"
                      tabIndex={0}
                      aria-label={`Audio progress scrubber for ${project.title}`}
                      aria-valuemin={0}
                      aria-valuemax={project.preset.duration}
                      aria-valuenow={Math.round(trackTime)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          onSeekProject(project, Math.min(trackDuration, trackTime + 10));
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          onSeekProject(project, Math.max(0, trackTime - 10));
                        } else if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          onPlayProject(project);
                        }
                      }}
                      data-cursor="SCRUB"
                      className="group/wave relative h-12 bg-charcoal border border-gridline px-3 py-2 flex items-end justify-between gap-[3px] cursor-pointer overflow-hidden"
                    >
                      {project.waveformBars.map((barHeight, barIdx) => {
                        const barPercent = (barIdx / project.waveformBars.length) * 100;
                        const isPlayed = barPercent <= progressPercent;
                        const dynamicHeight =
                          isTrackPlaying && liveSpectrum[barIdx]
                            ? Math.max(18, liveSpectrum[barIdx])
                            : barHeight;

                        return (
                          <span
                            key={barIdx}
                            style={{ height: `${dynamicHeight}%` }}
                            className={`flex-1 transition-all duration-100 ${
                              isTrackPlaying
                                ? isPlayed
                                  ? 'bg-acid'
                                  : 'bg-bone/50'
                                : isPlayed && isCurrentTrack
                                ? 'bg-acid/80'
                                : 'bg-slate/40 group-hover/wave:bg-bone/60'
                            }`}
                          />
                        );
                      })}
                    </div>

                    {/* Progress Readout & Range Input for Screen Readers/Fine Scrubbing */}
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate">
                      <span className={isTrackPlaying ? 'text-acid font-bold' : ''}>
                        {formatAudioTime(trackTime)}
                      </span>
                      <span className="uppercase tracking-widest text-[10px]">
                        {isTrackPlaying ? '● PLAYING PROCEDURAL STEM' : 'INTERACTIVE STEM PLAYER'}
                      </span>
                      <span>{formatAudioTime(trackDuration)}</span>
                    </div>
                  </div>

                  {/* Transport Controls & Listen CTA Button */}
                  <div className="flex items-center justify-between gap-4 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onPlayProject(project)}
                        data-cursor={isTrackPlaying ? 'PAUSE' : 'PLAY'}
                        className={`min-h-[44px] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.18em] uppercase inline-flex items-center gap-2.5 transition-all cursor-pointer ${
                          isTrackPlaying
                            ? 'bg-acid text-obsidian'
                            : 'bg-bone text-obsidian hover:bg-acid'
                        }`}
                      >
                        {isTrackPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>PAUSE STEM</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>LISTEN NOW</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onSeekProject(
                            project,
                            (trackTime + 25) % project.preset.duration
                          )
                        }
                        aria-label={`Skip forward 25 seconds in ${project.title}`}
                        className="min-w-[44px] min-h-[44px] bg-charcoal border border-gridline hover:border-acid text-bone hover:text-acid flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <SkipForward className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-ash">
                      <Volume2
                        className={`w-4 h-4 ${isTrackPlaying ? 'text-acid' : 'text-slate'}`}
                        aria-hidden="true"
                      />
                      <span>{isTrackPlaying ? '-1.4 dB TRUE PEAK' : 'READY'}</span>
                    </div>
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

