import { useState, useEffect } from 'react';
import CinematicNav from '../components/cinematic/CinematicNav';
import CinematicCursor from '../components/cinematic/CinematicCursor';
import ScrollBackground from '../components/cinematic/ScrollBackground';
import Hero from '../components/cinematic/Hero';
import About from '../components/cinematic/About';
import Experience from '../components/cinematic/Experience';
import Education from '../components/cinematic/Education';
import Skills from '../components/cinematic/Skills';
import Projects from '../components/cinematic/Projects';
import Contact from '../components/cinematic/Contact';
import Chatbot from '../components/Chatbot';

const CinematicView = () => {
  const [letterbox, setLetterbox] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  // Smooth Director's Cut Auto-Play Showreel scroll engine
  useEffect(() => {
    if (!autoPlay) return;
    let raf = 0;

    const stopOnUserInput = () => setAutoPlay(false);
    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });
    window.addEventListener('keydown', stopOnUserInput);

    const step = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setAutoPlay(false);
        return;
      }
      window.scrollBy(0, 1.35);
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
      window.removeEventListener('keydown', stopOnUserInput);
    };
  }, [autoPlay]);

  return (
    <div className="font-body min-h-screen bg-[#f4f1ea] dark:bg-[#050508] text-neutral-900 dark:text-[#f5f2eb] transition-colors duration-500 relative selection:bg-amber-500/30">
      <ScrollBackground />
      <CinematicCursor />

      <CinematicNav
        letterbox={letterbox}
        onToggleLetterbox={() => setLetterbox((v) => !v)}
        autoPlay={autoPlay}
        onToggleAutoPlay={() => setAutoPlay((v) => !v)}
      />

      <main className="relative z-10 pb-8">
        <Hero onPlayReel={() => setAutoPlay((v) => !v)} />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Lift Chatbot slightly clear of the 35mm bottom filmstrip bar */}
      <div className="relative z-[95] [&>button]:!bottom-14 [&>div]:!bottom-14">
        <Chatbot />
      </div>
    </div>
  );
};

export default CinematicView;
