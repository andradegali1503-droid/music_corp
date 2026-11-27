import React from 'react';
import { ArrowUp, Radio, Disc3 } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundEngine.playUiClick(880);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-obsidian text-bone border-t border-gridline relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16 pb-12">
        {/* Top Metadata Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-gridline">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 font-mono text-xs text-acid uppercase tracking-widest">
              <Radio className="w-4 h-4" aria-hidden="true" />
              <span>KLANGWERK® SOUND HOUSE</span>
            </div>
            <p className="font-sans text-sm text-ash max-w-sm leading-relaxed">
              Independent music production, spatial sound design, analog mixing &amp; mastering, and
              sonic identity for artists, cinema, and cultural pioneers.
            </p>
            <div className="font-mono text-[11px] text-slate uppercase tracking-widest pt-2">
              DOLBY ATMOS 7.1.4 · 2&quot; ANALOG TAPE · MODULAR LAB
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs text-slate uppercase tracking-[0.2em]">
              NAVIGATION // INDEX
            </div>
            <ul className="space-y-2 font-mono text-xs">
              {[
                { label: '01 — ABOUT', href: '#about' },
                { label: '02 — SERVICES', href: '#services' },
                { label: '03 — SELECTED FREQUENCIES', href: '#work' },
                { label: '04 — THE STUDIO', href: '#studio' },
                { label: '05 — OUR PROCESS', href: '#process' },
                { label: '06 — TESTIMONIALS', href: '#testimonials' },
                { label: '07 — START A PROJECT', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-ash hover:text-acid transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              <div className="font-mono text-xs text-slate uppercase tracking-[0.2em] mb-3">
                CHANNELS &amp; STREAMING
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'INSTAGRAM', href: 'https://instagram.com' },
                  { label: 'SPOTIFY', href: 'https://open.spotify.com' },
                  { label: 'YOUTUBE', href: 'https://youtube.com' },
                  { label: 'SOUNDCLOUD', href: 'https://soundcloud.com' },
                  { label: 'BANDCAMP', href: 'https://bandcamp.com' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-charcoal border border-gridline hover:border-acid font-mono text-[11px] text-bone hover:text-acid transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gridline">
              <div className="flex items-center gap-2 font-mono text-xs text-ash">
                <Disc3 className="w-4 h-4 text-acid animate-spin" aria-hidden="true" />
                <span>ALL FREQUENCIES RESERVED © {new Date().getFullYear()}</span>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="min-w-[44px] min-h-[44px] bg-charcoal border border-gridline hover:border-acid text-bone hover:text-acid flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Editorial Signature Wordmark */}
        <div className="pt-10 select-none overflow-hidden">
          <div className="font-display font-extrabold text-[13vw] leading-[0.82] tracking-tighter text-bone/10 hover:text-bone/20 transition-colors uppercase text-center">
            KLANGWERK®
          </div>
        </div>
      </div>
    </footer>
  );
};

