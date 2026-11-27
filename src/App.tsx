import React, { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { StudioSection } from './components/StudioSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './data/studioData';
import { soundEngine } from './utils/soundEngine';

export function App() {
  const [audioState, setAudioState] = useState(soundEngine.getState());
  const [preselectedService, setPreselectedService] = useState<string>('MUSIC PRODUCTION');

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(() => {
      setAudioState({ ...soundEngine.getState() });
    });
    return unsubscribe;
  }, []);

  const handleToggleGlobalAudio = () => {
    const currentProject =
      PORTFOLIO_PROJECTS.find((p) => p.id === audioState.currentTrackId) || PORTFOLIO_PROJECTS[0];
    soundEngine.playTrack(currentProject.preset);
  };

  const handlePlayProject = (project: PortfolioProject) => {
    soundEngine.playTrack(project.preset);
  };

  const handleSeekProject = (project: PortfolioProject, seconds: number) => {
    if (audioState.currentTrackId !== project.id || !audioState.isPlaying) {
      soundEngine.playTrack(project.preset, seconds);
    } else {
      soundEngine.seek(seconds);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-bone relative selection:bg-acid selection:text-obsidian">
      {/* Subtle Analog Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-film-grain opacity-70"
      />

      {/* Custom Magnetic Studio Cursor (Desktop fine pointer only) */}
      <CustomCursor />

      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-acid focus:text-obsidian focus:font-mono focus:text-xs focus:font-bold"
      >
        SKIP TO MAIN CONTENT
      </a>

      {/* Fixed Minimalist Studio Navigation */}
      <Navbar
        activeTrackId={audioState.currentTrackId}
        isPlaying={audioState.isPlaying}
        onToggleGlobalAudio={handleToggleGlobalAudio}
      />

      {/* Main Semantic Landmark */}
      <main id="main-content">
        {/* 00. Fullscreen Cinematic Hero Section */}
        <HeroSection
          isPlaying={audioState.isPlaying}
          activeTrackId={audioState.currentTrackId}
          onPlayFeatured={handleToggleGlobalAudio}
        />

        {/* Editorial Horizontal Marquee */}
        <MarqueeTicker variant="acid" />

        {/* 01. About / Creative Sound House Manifesto */}
        <AboutSection />

        {/* 02. Interactive Services (01 — 06) */}
        <ServicesSection
          onSelectServiceForInquiry={(serviceTitle) => setPreselectedService(serviceTitle)}
        />

        {/* 03. Selected Frequencies (Portfolio with Real Web Audio Synthesizer Players) */}
        <PortfolioSection
          activeTrackId={audioState.currentTrackId}
          isPlaying={audioState.isPlaying}
          currentTime={audioState.currentTime}
          duration={audioState.duration}
          onPlayProject={handlePlayProject}
          onSeekProject={handleSeekProject}
        />

        {/* Secondary Dark Marquee */}
        <MarqueeTicker variant="dark" />

        {/* 04. The Studio & Analog Hardware Gallery */}
        <StudioSection />

        {/* 05. Our 4-Step Process */}
        <ProcessSection />

        {/* 06. Editorial Demonstration Testimonials */}
        <TestimonialsSection />

        {/* 07. Final CTA & Validated Project Brief Form */}
        <ContactSection preselectedService={preselectedService} />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}

export default App;

