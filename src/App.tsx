import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LETTERS } from './data/letters';
import { AudioPlayer } from './components/AudioPlayer';
import { ScrollProgress } from './components/ScrollProgress';
import { useAudioController } from './hooks/useAudioController';
import { useScrollExperience } from './hooks/useScrollExperience';
import { HeroSection, type ExperiencePhase } from './sections/HeroSection';
import { LetterSection } from './sections/LetterSection';
import { FinalSection } from './sections/FinalSection';

export function App() {
  const [phase, setPhase] = useState<ExperiencePhase>('sealed');

  const audio = useAudioController();
  const scroll = useScrollExperience(phase === 'reading');

  useEffect(() => {
    if (phase !== 'reading') return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleStartOpening = useCallback(() => {
    audio.startExperienceAudio();
    setPhase('opening');
  }, [audio]);

  const handleCompleteOpening = useCallback(() => {
    setPhase('reading');
    window.requestAnimationFrame(() => {
      const firstLetter = document.getElementById('letter-01');
      if (firstLetter) {
        firstLetter.scrollIntoView({
          behavior: scroll.prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
  }, [scroll.prefersReducedMotion]);

  const handleContinueReading = useCallback(() => {
    scroll.scrollToTarget('letter-01');
  }, [scroll]);

  // Return to the opening view without resetting or restarting the background audio.
  const handleReadAgain = useCallback(() => {
    scroll.scrollToTarget('hero-opening');
  }, [scroll]);

  return (
    <div className="min-h-[100dvh] bg-[#F8F1E7] text-[#46352D]">
      <a
        href={phase === 'reading' ? '#letter-01' : '#open-letters-cta'}
        className="skip-link"
      >
        Lewati ke isi surat
      </a>

      <HeroSection
        phase={phase}
        reducedMotion={scroll.prefersReducedMotion}
        ambientPaused={scroll.ambientPaused}
        onStartOpening={handleStartOpening}
        onCompleteOpening={handleCompleteOpening}
        onContinueReading={handleContinueReading}
      />

      <ScrollProgress
        activeLetterIndex={scroll.activeLetterIndex}
        scrollProgress={scroll.scrollProgress}
        visible={phase === 'reading'}
        onSelectLetter={scroll.scrollToTarget}
      />

      <main id="main-content" tabIndex={-1}>
        {phase === 'reading' && (
          <div id="letters-journey">
            {LETTERS.length === 0 ? (
              <section className="mx-auto max-w-xl px-6 py-24 text-center">
                <h2 className="font-serif text-2xl text-[#46352D]">
                  Belum ada surat yang tersedia
                </h2>
                <p className="font-body mt-3 text-base text-[#6B503B]">
                  Tambahkan isi surat di berkas data surat untuk mulai membaca kenangan ini.
                </p>
              </section>
            ) : (
              <>
                {LETTERS.map((letter, index) => (
                  <LetterSection
                    key={letter.id}
                    letter={letter}
                    index={index}
                    reducedMotion={scroll.prefersReducedMotion}
                  />
                ))}

                <FinalSection
                  reducedMotion={scroll.prefersReducedMotion}
                  ambientPaused={scroll.ambientPaused}
                  onReadAgain={handleReadAgain}
                />
              </>
            )}
          </div>
        )}
      </main>

      <AudioPlayer
        audio={audio}
        ambientPaused={scroll.ambientPaused}
        prefersReducedMotion={scroll.prefersReducedMotion}
        onToggleAmbient={scroll.toggleAmbientMotion}
      />
    </div>
  );
}

export default App;
