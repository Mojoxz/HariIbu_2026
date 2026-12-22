import { LETTERS } from '../data/letters';

interface ScrollProgressProps {
  activeLetterIndex: number;
  scrollProgress: number;
  visible: boolean;
  onSelectLetter: (letterId: string) => void;
}

export function ScrollProgress({
  activeLetterIndex,
  scrollProgress,
  visible,
  onSelectLetter,
}: ScrollProgressProps) {
  if (!visible) return null;

  const activeLetter = LETTERS[activeLetterIndex] ?? LETTERS[0];
  const progressPct = Math.round(scrollProgress * 100);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-[#E8D9C5]/90"
      >
        <div
          className="h-full bg-[#7E4145] transition-[width] duration-150 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Slim top reading ribbon on mobile and tablet so no badge floats mid-content */}
      <nav
        aria-label="Progres membaca sepuluh surat"
        className="fixed inset-x-0 top-[3px] z-30 border-b border-[#8C6F56]/25 bg-[#F8F1E7]/96 px-4 lg:hidden"
      >
        <div className="mx-auto flex h-11 max-w-3xl items-center justify-between gap-3">
          <a
            href={`#${activeLetter.id}`}
            onClick={(event) => {
              event.preventDefault();
              onSelectLetter(activeLetter.id);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 font-serif text-xs font-medium tracking-[0.1em] text-[#46352D] uppercase"
          >
            <span>Surat {activeLetter.number} / 10</span>
          </a>
          <span className="truncate font-serif text-xs italic text-[#6B503B]">
            {activeLetter.title}
          </span>
        </div>
      </nav>

      <nav
        aria-label="Daftar sepuluh surat"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex"
      >
        <div className="relative flex flex-col items-end gap-0.5 py-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-[17px] top-3 w-px bg-[#8C6F56]/30"
          />

          {LETTERS.map((letter, idx) => {
            const isActive = idx === activeLetterIndex;
            return (
              <a
                key={letter.id}
                href={`#${letter.id}`}
                aria-current={isActive ? 'location' : undefined}
                aria-label={`Surat ${letter.number}: ${letter.title}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelectLetter(letter.id);
                }}
                className="group relative flex min-h-[36px] items-center gap-2.5 pr-2.5 pl-3 text-right transition-colors"
              >
                <span
                  className={`font-serif text-xs tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'font-semibold text-[#7E4145] opacity-100'
                      : 'text-[#6B503B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                  }`}
                >
                  {letter.number}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative z-10 block rounded-full border transition-all duration-200 ${
                    isActive
                      ? 'h-3 w-3 border-[#7E4145] bg-[#7E4145] scale-110'
                      : 'h-2 w-2 border-[#8C6F56] bg-[#F8F1E7] group-hover:border-[#46352D] group-hover:bg-[#E8D9C5]'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
