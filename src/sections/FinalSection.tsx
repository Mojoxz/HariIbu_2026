import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { FloatingParticles } from '../components/FloatingParticles';
import { LETTERS } from '../data/letters';

interface FinalSectionProps {
  reducedMotion: boolean;
  ambientPaused: boolean;
  onReadAgain: () => void;
}

const COLLAGE_TILTS = [-3.2, 2.4, -1.8, 3.1, -2.2, 2.6, -2.9, 1.5, -2.1, 2.8];

export function FinalSection({
  reducedMotion,
  ambientPaused,
  onReadAgain,
}: FinalSectionProps) {
  return (
    <section
      id="forever-home"
      aria-labelledby="forever-home-heading"
      className="relative overflow-x-clip border-t border-[#8C6F56]/25 bg-[#F8F1E7] px-5 pb-36 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:px-14 lg:pt-32"
    >
      <FloatingParticles
        variant="petals"
        paused={ambientPaused || reducedMotion}
        className="z-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-serif text-sm tracking-[0.18em] text-[#6B503B] uppercase">
            My Forever Home
          </p>
          <h2
            id="forever-home-heading"
            className="font-serif mt-3 text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.15] font-medium text-[#46352D]"
          >
            Sepuluh Kenangan, Satu Cinta yang Sama
          </h2>
        </div>

        <div
          aria-label="Kolase sepuluh foto kenangan bersama Ibu"
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6"
        >
          {LETTERS.map((letter, idx) => {
            const tilt = reducedMotion ? 0 : COLLAGE_TILTS[idx] ?? 0;
            const verticalNudge = idx % 2 === 1 ? 'sm:translate-y-4' : '';

            return (
              <motion.a
                key={letter.id}
                href={`#${letter.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.7,
                  delay: reducedMotion ? 0 : idx * 0.05,
                }}
                style={{ transform: `rotate(${tilt}deg)` }}
                aria-label={`Kembali ke Surat ${letter.number}: ${letter.title}`}
                className={`group shadow-photo block rounded-[2px] border border-[#8C6F56]/30 bg-[#FCF8F2] p-2 pb-5 transition-transform duration-300 hover:z-20 hover:scale-[1.03] ${verticalNudge}`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#E8D9C5]">
                  <img
                    src={letter.photo.src}
                    width={letter.photo.width}
                    height={letter.photo.height}
                    loading="lazy"
                    decoding="async"
                    alt={letter.photo.alt}
                    style={{ objectPosition: letter.photo.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="font-hand mt-2 block text-center text-base leading-tight text-[#46352D]">
                  Surat {letter.number}
                </span>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-2xl sm:mt-24"
        >
          <div
            aria-hidden="true"
            className="paper-grain pointer-events-none absolute inset-0 -z-10 translate-x-1 translate-y-1.5 rotate-[1deg] rounded-[2px] border border-[#8C6F56]/28 bg-[#EFE3D1] shadow-sm"
          />
          <div className="paper-sheet-real relative overflow-hidden rounded-[2px] border border-[#8C6F56]/35 px-7 py-11 text-center sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[34%]"
            />
            <div
              aria-hidden="true"
              className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[68%]"
            />

            <div
              aria-hidden="true"
              className="relative mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#C58F91]/80 bg-[#7E4145] font-serif text-sm tracking-wider text-[#F8F1E7]"
            >
              Ibu
            </div>

            <blockquote className="relative space-y-2">
              <p className="font-serif text-[clamp(1.45rem,3vw,2.15rem)] leading-[1.35] text-[#3B2B23]">
                &ldquo;To the world, you may be one person.
              </p>
              <p className="font-serif text-[clamp(1.45rem,3vw,2.15rem)] leading-[1.35] italic text-[#3B2B23]">
                But to me, you are my whole world.&rdquo;
              </p>
            </blockquote>

            <div
              aria-hidden="true"
              className="relative mx-auto my-7 h-px w-24 bg-[#8C6F56]/35"
            />

            <p className="font-body relative text-lg text-[#3B2B23] sm:text-xl">
              Thank you for everything, Mom.
            </p>
            <p className="font-hand relative mt-2 text-3xl text-[#7E4145] sm:text-4xl">
              Happy Mother&apos;s Day.
            </p>

            <div className="relative mt-9">
              <button
                type="button"
                onClick={onReadAgain}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-[3px] border border-[#7E4145] bg-[#7E4145] px-7 py-3 font-serif text-lg font-medium tracking-[0.03em] text-[#F8F1E7] transition-colors hover:bg-[#663337] active:scale-[0.98]"
              >
                <RotateCcw aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                Read Our Letters Again
              </button>
            </div>
          </div>
        </motion.div>

        <footer className="mt-16 border-t border-[#8C6F56]/20 pt-8 text-center">
          <p className="font-serif text-sm text-[#6B503B]">
            Ditulis dengan sepenuh hati, dari Anakmu untuk Ibu.
          </p>
        </footer>
      </div>
    </section>
  );
}
