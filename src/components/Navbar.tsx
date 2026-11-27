import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, ArrowUpRight, Radio } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/studioData';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  activeTrackId: string | null;
  isPlaying: boolean;
  onToggleGlobalAudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTrackId,
  isPlaying,
  onToggleGlobalAudio,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [berlinTime, setBerlinTime] = useState('22:48:12 CET');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-GB', {
          timeZone: 'Europe/Berlin',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setBerlinTime(`${timeString} CET`);
      } catch {
        setBerlinTime('22:48:12 CET');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { label: 'ABOUT', href: '#about', index: '01' },
    { label: 'SERVICES', href: '#services', index: '02' },
    { label: 'FREQUENCIES', href: '#work', index: '03' },
    { label: 'THE STUDIO', href: '#studio', index: '04' },
    { label: 'PROCESS', href: '#process', index: '05' },
    { label: 'CONTACT', href: '#contact', index: '06' },
  ];

  const activeProject = PORTFOLIO_PROJECTS.find((p) => p.id === activeTrackId) || PORTFOLIO_PROJECTS[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-gridline py-3.5'
          : 'bg-gradient-to-b from-obsidian/90 via-obsidian/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo + Studio Coordinates */}
        <div className="flex items-center gap-6">
          <a
            href="#hero"
            onClick={() => soundEngine.playUiClick(740)}
            className="group flex items-center gap-3 focus-visible:outline-acid cursor-pointer"
            aria-label="KLANGWERK Sound House Home"
          >
            {/* Graphic Equalizer Emblem */}
            <div className="w-9 h-9 bg-charcoal border border-gridline group-hover:border-acid flex items-end justify-center gap-[3px] p-2 transition-colors">
              <span
                className={`w-1 bg-acid transition-all ${
                  isPlaying ? 'h-full animate-eq-1' : 'h-3 group-hover:h-5'
                }`}
              />
              <span
                className={`w-1 bg-bone transition-all ${
                  isPlaying ? 'h-full animate-eq-2' : 'h-5 group-hover:h-3'
                }`}
              />
              <span
                className={`w-1 bg-acid transition-all ${
                  isPlaying ? 'h-full animate-eq-3' : 'h-2.5 group-hover:h-4'
                }`}
              />
              <span
                className={`w-1 bg-signal transition-all ${
                  isPlaying ? 'h-full animate-eq-2' : 'h-4 group-hover:h-5'
                }`}
              />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-[0.14em] text-bone flex items-center gap-1">
                KLANGWERK<span className="text-acid text-xs align-top">®</span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-slate hidden sm:inline">
                LDN · BER · NYC // SOUND HOUSE
              </span>
            </div>
          </a>

          {/* Live Studio Status Indicator */}
          <div className="hidden xl:flex items-center gap-2.5 pl-6 border-l border-gridline">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-acid"></span>
            </span>
            <span className="font-mono text-[11px] tracking-widest text-ash uppercase">
              STUDIO A LIVE · {berlinTime}
            </span>
          </div>
        </div>

        {/* Desktop Minimalist Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => soundEngine.playUiClick(620)}
              className="group relative py-2 font-mono text-xs tracking-[0.18em] text-ash hover:text-bone transition-colors cursor-pointer"
            >
              <span className="text-[10px] text-acid/80 mr-1.5 font-normal">{item.index}</span>
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-acid transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Controls: Live Monitor Toggle + Start Project CTA */}
        <div className="flex items-center gap-3">
          {/* Live Audio Monitor Pill */}
          <button
            type="button"
            onClick={onToggleGlobalAudio}
            data-cursor={isPlaying ? 'PAUSE' : 'LISTEN'}
            aria-label={
              isPlaying
                ? `Pause active studio stem: ${activeProject.title}`
                : `Listen to studio reel: ${activeProject.title}`
            }
            aria-pressed={isPlaying}
            className={`min-h-[44px] px-3.5 py-2 border flex items-center gap-2.5 font-mono text-xs tracking-wider transition-all cursor-pointer ${
              isPlaying
                ? 'bg-acid/15 border-acid text-acid'
                : 'bg-charcoal/90 border-gridline text-bone hover:border-acid/60'
            }`}
          >
            {isPlaying ? (
              <Volume2 className="w-4 h-4 text-acid animate-pulse" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate" aria-hidden="true" />
            )}
            <span className="hidden sm:inline uppercase">
              {isPlaying ? `ON AIR: ${activeProject.title}` : 'SOUND: STANDBY'}
            </span>
            {/* Mini equalizer bars */}
            <div className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span
                className={`w-[2px] bg-current transition-all ${
                  isPlaying ? 'h-3.5 animate-eq-1' : 'h-1.5'
                }`}
              />
              <span
                className={`w-[2px] bg-current transition-all ${
                  isPlaying ? 'h-3.5 animate-eq-2' : 'h-2.5'
                }`}
              />
              <span
                className={`w-[2px] bg-current transition-all ${
                  isPlaying ? 'h-3.5 animate-eq-3' : 'h-1'
                }`}
              />
            </div>
          </button>

          {/* Primary Header CTA */}
          <a
            href="#contact"
            onClick={() => soundEngine.playUiClick(920)}
            data-cursor="BOOK"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 bg-bone text-obsidian hover:bg-acid px-4 py-2.5 font-mono text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer"
          >
            <span>START A PROJECT</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          {/* Mobile Hamburger Trigger (44x44pt compliant) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-studio-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden min-w-[44px] min-h-[44px] bg-charcoal border border-gridline flex items-center justify-center text-bone hover:border-acid hover:text-acid transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-studio-nav"
          className="lg:hidden bg-obsidian/98 border-b border-gridline px-6 py-8 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-gridline font-mono text-xs text-slate">
            <span className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-acid" aria-hidden="true" />
              SIGNAL ROUTING // MENU
            </span>
            <span>{berlinTime}</span>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-4">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  soundEngine.playUiClick(680);
                }}
                className="flex items-center justify-between py-2.5 border-b border-gridline/50 font-display text-2xl font-bold tracking-wider text-bone hover:text-acid transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-acid">//{item.index}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] bg-acid text-obsidian font-mono text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2"
            >
              <span>LET'S CREATE SOMETHING</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

