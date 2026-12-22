import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Envelope } from '../components/Envelope';
import { LetterPaper } from '../components/LetterPaper';
import { MemoryPhoto } from '../components/MemoryPhoto';
import { type LetterData } from '../data/letters';

gsap.registerPlugin(ScrollTrigger);

interface LetterSectionProps {
  letter: LetterData;
  index: number;
  reducedMotion: boolean;
}

export function LetterSection({ letter, index, reducedMotion }: LetterSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const envelopeWrapRef = useRef<HTMLDivElement | null>(null);
  const photoParallaxRef = useRef<HTMLDivElement | null>(null);

  const [openProgress, setOpenProgress] = useState(reducedMotion ? 1 : 0);
  const [isRevealed, setIsRevealed] = useState(reducedMotion);
  const [manuallyOpened, setManuallyOpened] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setOpenProgress(1);
      setIsRevealed(true);
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const progressState = { value: 0 };

      gsap.to(progressState, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 84%',
          end: 'top 22%',
          scrub: 0.55,
          onUpdate: () => {
            setOpenProgress(progressState.value);
            if (progressState.value >= 0.36) {
              setIsRevealed(true);
            }
          },
        },
      });

      // Keep desktop parallax gentle and skip on mobile for lighter scroll frames.
      if (window.innerWidth >= 1024 && photoParallaxRef.current) {
        const yRange = index % 2 === 0 ? -24 : 20;
        gsap.fromTo(
          photoParallaxRef.current,
          { y: -yRange },
          {
            y: yRange,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (envelopeWrapRef.current) {
        const fromVars: gsap.TweenVars =
          letter.motionStyle === 'tilted-unfold'
            ? { y: 30, rotate: -3, opacity: 0.4 }
            : letter.motionStyle === 'gentle-slide'
              ? { x: -24, y: 18, rotate: 2, opacity: 0.4 }
              : letter.motionStyle === 'deep-reveal'
                ? { y: 34, scale: 0.93, opacity: 0.35 }
                : letter.motionStyle === 'ceremonial-open'
                  ? { y: 36, scale: 0.91, opacity: 0.3 }
                  : { y: 26, opacity: 0.45 };

        gsap.fromTo(envelopeWrapRef.current, fromVars, {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 88%',
            end: 'top 44%',
            scrub: 0.5,
          },
        });
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [index, letter.motionStyle, reducedMotion]);

  const effectiveProgress = manuallyOpened || reducedMotion ? 1 : openProgress;
  const effectiveRevealed = manuallyOpened || reducedMotion || isRevealed;

  // Subtle shift between cotton ivory and soft linen so each chapter breathes without striped templates.
  const surfaceBg =
    index % 3 === 1
      ? 'bg-[#F4ECE0]'
      : index === 9
        ? 'bg-[#F6EDE1]'
        : 'bg-[#F8F1E7]';

  const handleManualOpen = () => {
    setManuallyOpened(true);
    setOpenProgress(1);
    setIsRevealed(true);
  };

  return (
    <section
      ref={sectionRef}
      id={letter.id}
      aria-labelledby={`${letter.id}-heading`}
      className={`relative scroll-mt-16 overflow-x-clip border-t border-[#8C6F56]/18 px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-32 ${surfaceBg}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div
          ref={envelopeWrapRef}
          className="mx-auto mb-12 flex max-w-lg flex-col items-center pt-4 text-center sm:mb-16 sm:pt-6"
        >
          <Envelope
            sealLabel={letter.roman}
            addressTop={`Surat ${letter.number}`}
            addressSub={letter.title}
            openProgress={effectiveProgress}
            size="section"
            letterPreviewTitle={letter.title}
          />

          <p className="font-serif mt-5 text-sm tracking-[0.18em] text-[#5E4432] uppercase">
            Amplop {letter.number}
          </p>

          {!effectiveRevealed && (
            <button
              type="button"
              onClick={handleManualOpen}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-[3px] border border-[#8C6F56]/45 bg-[#FCF8F2] px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#3B2B23] transition-colors hover:bg-[#E8D9C5] active:scale-[0.98]"
            >
              Sobek &amp; buka surat ini
            </button>
          )}
        </div>

        {letter.layout === 'landscape-crown' ? (
          <div className="mx-auto flex max-w-4xl flex-col gap-10 sm:gap-12">
            <div ref={photoParallaxRef} className="mx-auto w-full max-w-3xl">
              <MemoryPhoto
                letter={letter}
                isRevealed={effectiveRevealed}
                reducedMotion={reducedMotion}
              />
            </div>
            <div className="mx-auto w-full max-w-3xl">
              <LetterPaper
                letter={letter}
                isRevealed={effectiveRevealed}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        ) : letter.layout === 'photo-left' ? (
          <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:items-center lg:gap-14">
            <div ref={photoParallaxRef} className="mx-auto w-full max-w-[420px] lg:max-w-none">
              <MemoryPhoto
                letter={letter}
                isRevealed={effectiveRevealed}
                reducedMotion={reducedMotion}
              />
            </div>
            <div className="min-w-0">
              <LetterPaper
                letter={letter}
                isRevealed={effectiveRevealed}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:items-center lg:gap-14">
            <div className="order-2 min-w-0 lg:order-1">
              <LetterPaper
                letter={letter}
                isRevealed={effectiveRevealed}
                reducedMotion={reducedMotion}
              />
            </div>
            <div
              ref={photoParallaxRef}
              className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-none"
            >
              <MemoryPhoto
                letter={letter}
                isRevealed={effectiveRevealed}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
