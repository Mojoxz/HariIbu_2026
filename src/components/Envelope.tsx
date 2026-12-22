import { type CSSProperties } from 'react';

interface EnvelopeProps {
  sealLabel: string;
  addressTop: string;
  addressSub?: string;
  /** 0 = sealed, 0.1..0.48 = left edge tears off, 0.4..1 = letter slides out from left */
  openProgress: number;
  size?: 'hero' | 'section';
  letterPreviewTitle?: string;
  className?: string;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

// Interlocking jagged deckle seam at ~14.5% width so the left strip tears naturally from the body.
const SEAM_POINTS: Array<[number, number]> = [
  [14.2, 0],
  [15.6, 5],
  [13.7, 10],
  [15.3, 16],
  [13.2, 22],
  [15.8, 28],
  [13.9, 34],
  [12.8, 40],
  [15.4, 46],
  [13.6, 52],
  [15.2, 58],
  [13.1, 64],
  [15.7, 70],
  [13.8, 76],
  [15.0, 82],
  [13.2, 88],
  [15.4, 94],
  [14.4, 100],
];

const LEFT_STRIP_CLIP = `polygon(0% 0%, ${SEAM_POINTS.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 0% 100%)`;

const RIGHT_BODY_CLIP = `polygon(${SEAM_POINTS.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 100% 100%, 100% 0%)`;

const FIBER_RIM_CLIP = `polygon(${SEAM_POINTS.map(([x, y]) => `${(x - 0.65).toFixed(2)}% ${y}%`).join(', ')}, ${[
  ...SEAM_POINTS,
]
  .reverse()
  .map(([x, y]) => `${(x + 1.15).toFixed(2)}% ${y}%`)
  .join(', ')})`;

const SEAM_SVG_PATH = SEAM_POINTS.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(x * 4).toFixed(1)} ${(y * 2.5).toFixed(1)}`).join(' ');

export function Envelope({
  sealLabel,
  addressTop,
  addressSub,
  openProgress,
  size = 'section',
  letterPreviewTitle,
  className = '',
}: EnvelopeProps) {
  const p = clamp01(openProgress);

  const ripSeam = clamp01((p - 0.04) / 0.24);
  const stripTear = clamp01((p - 0.12) / 0.38);
  const sealSplit = clamp01((p - 0.06) / 0.26);
  const letterEmerge = clamp01((p - 0.34) / 0.58);

  // Shift the envelope subtly right as the letter pulls left so the pair stays centered on mobile.
  const stageShiftX = letterEmerge * (size === 'hero' ? 14 : 13);

  const stripStyle: CSSProperties = {
    clipPath: LEFT_STRIP_CLIP,
    transform: `translate3d(${(-stripTear * 46).toFixed(1)}px, ${(stripTear * 28).toFixed(
      1
    )}px, 0) rotate(${(-stripTear * 20).toFixed(1)}deg) rotateY(${(-stripTear * 24).toFixed(
      1
    )}deg)`,
    transformOrigin: '14% 88%',
    opacity: Math.max(0, 1 - Math.max(0, stripTear - 0.45) * 1.9),
  };

  const paperSlideStyle: CSSProperties = {
    transform: `translate3d(${(-letterEmerge * (size === 'hero' ? 46 : 44)).toFixed(1)}%, ${(
      -letterEmerge * 1.5
    ).toFixed(1)}%, 0) rotate(${(-letterEmerge * 1.8).toFixed(2)}deg)`,
    opacity: p > 0.24 ? Math.min(1, (p - 0.24) * 4) : 0,
  };

  const dims =
    size === 'hero'
      ? 'w-full max-w-[420px] aspect-[1.58/1]'
      : 'w-full max-w-[280px] sm:max-w-[340px] aspect-[1.58/1]';

  return (
    <div
      className={`envelope-perspective relative mx-auto select-none ${dims} ${className}`}
      aria-hidden="true"
    >
      <div
        className="preserve-3d relative h-full w-full will-change-transform"
        style={{ transform: `translate3d(${stageShiftX.toFixed(1)}%, 0, 0)` }}
      >
        <div
          className="pointer-events-none absolute inset-0 z-[1] rounded-r-[4px] bg-[#DFCCB4]"
          style={{ clipPath: RIGHT_BODY_CLIP }}
        />

        <div
          className="paper-sheet-real absolute inset-y-[7%] left-[15%] z-[2] flex w-[76%] flex-col justify-between rounded-[2px] border border-[#8C6F56]/35 px-3.5 py-3 text-left will-change-transform sm:px-5 sm:py-4"
          style={paperSlideStyle}
        >
          <div className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[34%]" />
          <div className="paper-fold-crease pointer-events-none absolute inset-x-0 top-[68%]" />

          <div className="relative border-b border-[#8C6F56]/24 pb-1.5">
            <span className="font-hand block text-base leading-none text-[#5E4432]">
              Untuk Ibu,
            </span>
            {letterPreviewTitle && (
              <p className="font-serif mt-1 line-clamp-1 text-xs font-medium text-[#3B2B23] sm:text-sm">
                {letterPreviewTitle}
              </p>
            )}
          </div>

          <div className="relative space-y-2 py-1 opacity-70">
            <div className="h-[1.5px] w-11/12 rounded bg-[#8C6F56]/45" />
            <div className="h-[1.5px] w-full rounded bg-[#8C6F56]/38" />
            <div className="h-[1.5px] w-5/6 rounded bg-[#8C6F56]/34" />
            <div className="h-[1.5px] w-3/4 rounded bg-[#8C6F56]/28" />
          </div>

          <span className="font-hand relative self-end text-sm text-[#5E4432]">Anakmu</span>
        </div>

        <div
          className="pointer-events-none absolute inset-y-[3%] left-[12.5%] z-[3] w-[6%] rounded-l-[2px]"
          style={{
            background:
              'linear-gradient(to right, rgba(44, 31, 25, 0.56) 0%, rgba(44, 31, 25, 0.22) 55%, rgba(44, 31, 25, 0) 100%)',
            opacity: Math.min(1, stripTear * 2.2),
          }}
        />

        <div
          className="pointer-events-none absolute inset-0 z-[4] bg-[#FBF4E8]"
          style={{
            clipPath: FIBER_RIM_CLIP,
            opacity: Math.min(1, stripTear * 2.5),
          }}
        />

        <div
          className="paper-grain shadow-envelope absolute inset-0 z-[5] rounded-r-[4px] border border-[#8C6F56]/45"
          style={{
            clipPath: RIGHT_BODY_CLIP,
            background:
              'radial-gradient(ellipse at 56% 42%, #F3E9D8 0%, #E9DAC5 66%, #DEC9AF 100%)',
          }}
        >
          <div className="pointer-events-none absolute inset-y-[8%] left-[19%] right-[5%] rounded-[2px] border border-[#8C6F56]/22" />

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 400 250"
            preserveAspectRatio="none"
          >
            <path
              d="M58 0 L248 118 L400 0"
              fill="none"
              stroke="#8C6F56"
              strokeOpacity="0.17"
              strokeWidth="1"
            />
            <path
              d={SEAM_SVG_PATH}
              fill="none"
              stroke="#5E4432"
              strokeOpacity={Math.max(0.15, 0.52 - stripTear * 0.45)}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </svg>

          <div className="pointer-events-none absolute right-[6%] top-[9%] flex items-center">
            <svg
              className="mr-[-14px] h-10 w-16 text-[#6B503B]/45 sm:w-20"
              viewBox="0 0 80 40"
              fill="none"
            >
              <path d="M2 10 Q18 5, 34 10 T66 10" stroke="currentColor" strokeWidth="1" />
              <path d="M4 19 Q20 14, 36 19 T68 19" stroke="currentColor" strokeWidth="1" />
              <path d="M6 28 Q22 23, 38 28 T70 28" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="relative flex h-12 w-10 flex-col items-center justify-center rounded-[1px] border border-dashed border-[#8E4F53]/70 bg-[#FAF3E8] p-1 text-center shadow-xs sm:h-14 sm:w-12">
              <svg className="h-5 w-5 text-[#7E4145]/80 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none">
                <path d="M12 20 C12 13, 12 9, 12 5" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M12 11 C8 10, 6 7, 8 4.5 C10.5 5, 12 7.5, 12 11 Z"
                  fill="#C58F91"
                  fillOpacity="0.45"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <path
                  d="M12 13 C16 12, 18 9, 16 6.5 C13.5 7, 12 9.5, 12 13 Z"
                  fill="#C58F91"
                  fillOpacity="0.45"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              </svg>
              <span className="font-serif mt-0.5 text-[7px] font-semibold tracking-[0.12em] text-[#5E4432] uppercase sm:text-[8px]">
                Hari Ibu
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-[23%] right-[10%] flex flex-col justify-center pt-5 text-left">
            <span className="font-serif text-[10px] tracking-[0.16em] text-[#5E4432] uppercase sm:text-[11px]">
              Kepada:
            </span>
            <p
              className={`font-serif mt-0.5 font-medium text-[#3B2B23] ${
                size === 'hero' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {addressTop}
            </p>
            <div className="my-1.5 h-px w-24 bg-[#8C6F56]/30" />
            {addressSub && (
              <p className="font-hand line-clamp-1 text-base text-[#5E4432] sm:text-lg">
                {addressSub}
              </p>
            )}
          </div>
        </div>

        <div
          className="paper-grain shadow-envelope pointer-events-none absolute inset-0 z-[6] rounded-l-[4px] border-y border-l border-[#8C6F56]/45 will-change-transform"
          style={{
            ...stripStyle,
            background:
              'linear-gradient(to right, #DEC9AF 0%, #EADBC6 65%, #F4EADB 100%)',
          }}
        >
          <span
            className="absolute inset-y-0 left-[46%] w-px bg-[#8C6F56]/25"
            style={{ opacity: 0.7 }}
          />
        </div>

        <div
          className="pointer-events-none absolute left-[13.5%] top-0 z-[7] w-[3px] rounded-full bg-[#3B2B23]/45"
          style={{
            height: `${(ripSeam * 100).toFixed(1)}%`,
            opacity: stripTear > 0.35 ? Math.max(0, 1 - (stripTear - 0.35) * 2.5) : ripSeam,
          }}
        />

        <div
          className="pointer-events-none absolute left-[14.5%] top-1/2 z-[8] -translate-x-1/2 -translate-y-1/2"
          style={{
            opacity: Math.max(0, 1 - sealSplit * 1.2),
          }}
        >
          <div className="relative flex h-11 w-11 items-center justify-center sm:h-13 sm:w-13">
            <span
              className="absolute inset-0 rounded-full border border-[#C58F91]/85 bg-[#8E4F53]"
              style={{
                clipPath: 'inset(0 48% 0 0)',
                transform: `translate(${(-sealSplit * 22).toFixed(1)}px, ${(sealSplit * 12).toFixed(
                  1
                )}px) rotate(${(-sealSplit * 28).toFixed(1)}deg)`,
                boxShadow:
                  'inset 0 2px 4px rgba(248, 241, 231, 0.32), 0 4px 10px rgba(46, 33, 27, 0.36)',
              }}
            />
            <span
              className="absolute inset-0 rounded-full border border-[#C58F91]/85 bg-[#7E4145]"
              style={{
                clipPath: 'inset(0 0 0 52%)',
                transform: `translate(${(sealSplit * 8).toFixed(1)}px, ${(sealSplit * 4).toFixed(
                  1
                )}px) rotate(${(sealSplit * 10).toFixed(1)}deg)`,
                boxShadow:
                  'inset 0 2px 4px rgba(248, 241, 231, 0.25), 0 4px 10px rgba(46, 33, 27, 0.36)',
              }}
            />
            <span
              className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#F8F1E7]/45 font-serif text-[11px] font-medium tracking-wider text-[#F8F1E7] sm:h-9 sm:w-9 sm:text-xs"
              style={{
                transform: `scale(${(1 - sealSplit * 0.22).toFixed(3)})`,
              }}
            >
              {sealLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
