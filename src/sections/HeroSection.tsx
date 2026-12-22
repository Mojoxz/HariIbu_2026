import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Envelope } from '../components/Envelope';
import { FloatingParticles } from '../components/FloatingParticles';
import { OpeningAnimation } from '../components/OpeningAnimation';

export type ExperiencePhase = 'sealed' | 'opening' | 'reading';

interface HeroSectionProps {
  phase: ExperiencePhase;
  reducedMotion: boolean;
  ambientPaused: boolean;
  onStartOpening: () => void;
  onCompleteOpening: () => void;
  onContinueReading: () => void;
}

export function HeroSection({
  phase,
  reducedMotion,
  ambientPaused,
  onStartOpening,
  onCompleteOpening,
  onContinueReading,
}: HeroSectionProps) {
  return (
    <header
      id="hero-opening"
      className="dark-surface relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#2C1F19] px-5 py-10 text-[#F8F1E7] sm:px-8 sm:py-14"
    >
      {/* Eager wood-desk background image satisfies R-40 hero media discovery */}
      <img
        src="/textures/wood-desk.svg"
        width={1600}
        height={1000}
        fetchPriority="high"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Single deliberate morning sunlight beam across the walnut desk (R-13) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl sm:h-[680px] sm:w-[680px]"
        style={{
          background:
            'radial-gradient(circle, rgba(248, 228, 200, 0.42) 0%, rgba(197, 143, 145, 0.14) 48%, rgba(44, 31, 25, 0) 76%)',
        }}
      />

      <FloatingParticles
        variant="dust"
        paused={ambientPaused || reducedMotion}
        className="z-[1]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {phase === 'opening' ? (
          <OpeningAnimation
            reducedMotion={reducedMotion}
            onComplete={onCompleteOpening}
          />
        ) : (
          <>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex items-center justify-center gap-4 sm:mb-5"
            >
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-transparent to-[#E8D9C5]/55 sm:w-16"
              />
              <img
                src="/logo-wax-seal.svg"
                width={64}
                height={64}
                fetchPriority="high"
                alt="Emblem segel lilin dan bunga kering 10 Letters for Mom"
                className="h-14 w-14 drop-shadow-[0_6px_14px_rgba(16,10,7,0.45)] sm:h-16 sm:w-16"
              />
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-l from-transparent to-[#E8D9C5]/55 sm:w-16"
              />
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-hand text-2xl text-[#E8D9C5] sm:text-3xl"
            >
              To the most wonderful woman in my life.
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="font-serif mt-3 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.01em] text-[#F8F1E7]"
            >
              10 Letters for Mom — A Thousand Words I Never Said
            </motion.h1>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 w-full sm:mt-8"
            >
              <Envelope
                sealLabel="Ibu"
                addressTop="Ibu Tercinta"
                addressSub="10 Surat, 10 Kenangan"
                openProgress={phase === 'reading' ? 0.56 : 0}
                size="hero"
                letterPreviewTitle="Untuk Perempuan Pertama dalam Hidupku"
              />
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="font-body mt-8 max-w-lg text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed italic text-[#E8D9C5]"
            >
              Mom, there are so many things I never said, so I wrote them here.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45 }}
              className="mt-8 flex flex-col items-center gap-4"
            >
              {phase === 'sealed' ? (
                <button
                  id="open-letters-cta"
                  type="button"
                  onClick={onStartOpening}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-[3px] border border-[#C58F91]/60 bg-[#7E4145] px-8 py-3 font-serif text-lg font-medium tracking-[0.04em] text-[#F8F1E7] shadow-envelope transition-all duration-200 hover:bg-[#924C51] active:scale-[0.98]"
                >
                  Open Your Letters
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onContinueReading}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-[3px] border border-[#E8D9C5]/50 bg-[#7E4145] px-7 py-3 font-serif text-lg font-medium tracking-[0.04em] text-[#F8F1E7] transition-colors hover:bg-[#924C51] active:scale-[0.98]"
                >
                  Mulai dari Surat Pertama
                  <ChevronDown aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}

              <p className="font-body text-xs tracking-[0.06em] text-[#E8D9C5]/85">
                {phase === 'sealed'
                  ? 'Nyalakan suara perangkat untuk mendengarkan lagu pengiring'
                  : 'Gulir perlahan untuk membuka surat demi surat'}
              </p>
            </motion.div>
          </>
        )}
      </div>
    </header>
  );
}
