import { motion } from 'framer-motion';
import { type LetterData } from '../data/letters';

interface LetterPaperProps {
  letter: LetterData;
  isRevealed: boolean;
  reducedMotion: boolean;
}

export function LetterPaper({ letter, isRevealed, reducedMotion }: LetterPaperProps) {
  const showRuledLines =
    letter.number === '01' ||
    letter.number === '03' ||
    letter.number === '05' ||
    letter.number === '07' ||
    letter.number === '09';

  const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, x: -42, rotate: -1.3 }}
      animate={
        isRevealed || reducedMotion
          ? { opacity: 1, x: 0, rotate: 0 }
          : { opacity: 0.14, x: -42, rotate: -1.3 }
      }
      transition={{ duration: reducedMotion ? 0 : 0.92, ease: revealEase }}
      className="relative"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 -z-10 translate-x-1 translate-y-1.5 -rotate-[1deg] rounded-[2px] border border-[#8C6F56]/28 bg-[#EFE3D1] shadow-sm"
      />

      <article
        aria-labelledby={`${letter.id}-heading`}
        className="paper-sheet-real relative overflow-hidden rounded-[2px] border border-[#8C6F56]/35 px-6 py-8 sm:pl-14 sm:pr-10 sm:py-11 lg:pl-16 lg:pr-12 lg:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-9 hidden w-px bg-[#8E4F53]/22 sm:block lg:left-11"
        />

        <div
          aria-hidden="true"
          className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[33%] z-10"
        />
        <div
          aria-hidden="true"
          className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[67%] z-10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#D9C4AA]/30 blur-2xl"
        />

        <header className="relative z-20 mb-6 border-b border-[#8C6F56]/26 pb-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-serif text-sm tracking-[0.14em] text-[#5E4432] uppercase">
              Surat {letter.number} dari 10
            </p>
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-11 items-center justify-center rounded-full border border-[#8C6F56]/35 bg-[#F8F1E7]/70 font-serif text-base italic text-[#5E4432]"
            >
              {letter.roman}
            </span>
          </div>

          <motion.h2
            id={`${letter.id}-heading`}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isRevealed || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{
              duration: reducedMotion ? 0 : 0.72,
              delay: reducedMotion ? 0 : 0.14,
              ease: revealEase,
            }}
            className="font-serif mt-2.5 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.18] font-medium text-[#3B2B23]"
          >
            {letter.title}
          </motion.h2>

          <svg
            aria-hidden="true"
            className="mt-3.5 h-3 w-24 text-[#8C6F56]/55"
            viewBox="0 0 96 12"
            fill="none"
          >
            <line x1="0" y1="6" x2="36" y2="6" stroke="currentColor" strokeWidth="0.9" />
            <path d="M44 6 L48 2 L52 6 L48 10 Z" stroke="currentColor" strokeWidth="0.9" />
            <line x1="60" y1="6" x2="96" y2="6" stroke="currentColor" strokeWidth="0.9" />
          </svg>
        </header>

        <div
          className={`relative z-20 max-w-[60ch] space-y-5 ${
            showRuledLines ? 'stationery-ruled-body pb-1' : ''
          }`}
        >
          <motion.p
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={isRevealed || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.24 }}
            className="font-hand text-2xl leading-[2rem] text-[#5E4432] sm:text-[1.7rem]"
          >
            {letter.salutation}
          </motion.p>

          {letter.paragraphs.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={isRevealed || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{
                duration: reducedMotion ? 0 : 0.78,
                delay: reducedMotion ? 0 : 0.36 + idx * 0.24,
                ease: revealEase,
              }}
              className="font-body text-[clamp(1rem,1.12vw,1.06rem)] leading-[2rem] text-[#3B2B23]"
            >
              {paragraph}
            </motion.p>
          ))}

          {letter.closingHighlight && (
            <motion.blockquote
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={isRevealed || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                delay: reducedMotion ? 0 : 1.1,
                ease: revealEase,
              }}
              className="my-7 border-y border-[#7E4145]/40 py-5"
            >
              <p className="font-serif text-[clamp(1.25rem,2.1vw,1.58rem)] leading-[1.52] italic text-[#3B2B23]">
                &ldquo;{letter.closingHighlight}&rdquo;
              </p>
            </motion.blockquote>
          )}
        </div>

        <motion.footer
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={isRevealed || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 1.05 }}
          className="relative z-20 mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#8C6F56]/22 pt-5"
        >
          <p className="font-hand max-w-[26ch] text-lg leading-snug text-[#5E4432]">
            {letter.handwrittenMargin}
          </p>

          <div className="text-right">
            <span className="font-body block text-xs tracking-[0.12em] text-[#5E4432] uppercase">
              Dengan segenap sayang,
            </span>
            <span className="font-hand mt-1 block text-3xl text-[#3B2B23]">
              {letter.signature}
            </span>
            <svg
              aria-hidden="true"
              className="ml-auto mt-0.5 h-3 w-20 text-[#7E4145]/60"
              viewBox="0 0 88 12"
              fill="none"
            >
              <path
                d="M4 9 C26 3, 58 2, 84 6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </motion.footer>
      </article>
    </motion.div>
  );
}
