import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Envelope } from './Envelope';

interface OpeningAnimationProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

const OPENING_DURATION_MS = 18000;

export function OpeningAnimation({ reducedMotion, onComplete }: OpeningAnimationProps) {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let frameId = 0;
    let completed = false;

    const tick = (now: number) => {
      const nextElapsed = Math.min(OPENING_DURATION_MS, now - start);
      setElapsedMs(nextElapsed);

      if (nextElapsed >= OPENING_DURATION_MS && !completed) {
        completed = true;
        onComplete();
        return;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => {
        if (!completed) {
          completed = true;
          onComplete();
        }
      }, 2800);
      return () => window.clearTimeout(quickTimer);
    }

    frameId = window.requestAnimationFrame(tick);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [onComplete, reducedMotion]);

  // Map 0..18s across beats: desk lift (0-2s), left tear & leftward slide (2-9.6s), unfolded letter zoom (9.6-16.6s), handoff (16.6-18s).
  const envelopeProgress = Math.min(1, Math.max(0, (elapsedMs - 2000) / 7400));
  const showPrologueSheet = elapsedMs >= 9600 || reducedMotion;
  const zoomFactor = reducedMotion
    ? 1
    : elapsedMs < 9600
      ? 1 + (elapsedMs / 9600) * 0.035
      : 1.035 + Math.min(1, (elapsedMs - 9600) / 7000) * 0.055;
  const fadeOutProgress = reducedMotion
    ? 0
    : Math.min(1, Math.max(0, (elapsedMs - 16600) / 1400));

  const progressPct = Math.round((elapsedMs / OPENING_DURATION_MS) * 100);

  return (
    <div
      className="relative flex w-full flex-col items-center justify-center px-4 py-8 text-center"
      style={{
        opacity: 1 - fadeOutProgress * 0.85,
      }}
    >
      <div
        className="relative flex w-full max-w-xl flex-col items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `scale(${zoomFactor.toFixed(3)})`,
        }}
      >
        {!showPrologueSheet ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <Envelope
              sealLabel="Ibu"
              addressTop="Ibu Tercinta"
              addressSub="Sepuluh surat dari anakmu"
              openProgress={envelopeProgress}
              size="hero"
              letterPreviewTitle="A Thousand Words I Never Said"
            />
            <p
              aria-live="polite"
              className="font-serif mt-8 text-lg italic text-[#F8F1E7] sm:text-xl"
            >
              {elapsedMs < 3200
                ? 'Menyiapkan amplop surat pertama...'
                : elapsedMs < 6200
                  ? 'Menyobek sisi kiri amplop perlahan...'
                  : 'Surat meluncur keluar dari sisi kiri...'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -48, rotate: -1.8, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="paper-sheet-real relative w-full max-w-lg overflow-hidden rounded-[2px] border border-[#8C6F56]/40 px-7 py-9 text-left text-[#3B2B23] sm:px-11 sm:py-11"
          >
            <div
              aria-hidden="true"
              className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[35%]"
            />
            <div
              aria-hidden="true"
              className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[70%]"
            />

            <p className="font-hand relative text-2xl text-[#5E4432]">Untuk Ibu,</p>
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.45 }}
              className="font-body relative mt-4 text-base leading-[1.9] text-[#3B2B23] sm:text-lg"
            >
              Ada sepuluh surat yang kusimpan di sini. Tidak perlu dibaca tergesa-gesa.
              Bukalah satu per satu saat Ibu menggulir halaman ini, pelan saja, seperti
              kesabaran yang selalu Ibu berikan padaku.
            </motion.p>
            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : 1.6 }}
              className="font-hand relative mt-6 text-right text-2xl text-[#5E4432]"
            >
              Dengan cinta, Anakmu
            </motion.p>
          </motion.div>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <div
          aria-hidden="true"
          className="h-[2px] w-44 overflow-hidden rounded-full bg-[#F8F1E7]/25"
        >
          <div
            className="h-full bg-[#E8D9C5] transition-[width] duration-150"
            style={{ width: `${reducedMotion ? 100 : progressPct}%` }}
          />
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="inline-flex min-h-[44px] items-center rounded-[3px] border border-[#E8D9C5]/45 bg-[#2C1F19]/80 px-4 py-2 text-xs tracking-[0.08em] text-[#F8F1E7] transition-colors hover:bg-[#3E2D24] active:scale-[0.98]"
        >
          Lanjut ke Surat Pertama
        </button>
      </div>
    </div>
  );
}
