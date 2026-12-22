import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, X } from 'lucide-react';
import { type LetterData } from '../data/letters';

interface MemoryPhotoProps {
  letter: LetterData;
  isRevealed: boolean;
  reducedMotion: boolean;
}

export function MemoryPhoto({ letter, isRevealed, reducedMotion }: MemoryPhotoProps) {
  const { photo } = letter;
  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [retryCount, setRetryCount] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
    triggerRef.current?.focus();
  };

  const handleRetry = () => {
    setLoadState('loading');
    setRetryCount((prev) => prev + 1);
  };

  const imgSrc = retryCount > 0 ? `${photo.src}?retry=${retryCount}` : photo.src;

  const isLandscape = photo.width > photo.height;
  const isExtraTall = photo.height / photo.width > 1.85;

  const aspectClass = isLandscape
    ? 'aspect-[4/3]'
    : isExtraTall
      ? 'aspect-[9/14] max-w-[360px] mx-auto'
      : 'aspect-[3/4]';

  const variantConfig: Record<
    LetterData['photo']['variant'],
    {
      frameClass: string;
      initialOffset: { x: number; y: number; rotate: number };
      restRotate: number;
      showTape?: boolean;
      showCorners?: boolean;
      showStamp?: boolean;
      showBotanical?: boolean;
    }
  > = {
    'polaroid-tilt': {
      frameClass: 'bg-[#FCF8F2] p-3 pb-11 sm:p-4 sm:pb-12 border border-[#8C6F56]/25',
      initialOffset: { x: -24, y: 24, rotate: -6 },
      restRotate: -2.2,
      showTape: true,
    },
    'linen-tuck': {
      frameClass: 'bg-[#EFE4D3] p-3.5 sm:p-5 border border-[#8C6F56]/35',
      initialOffset: { x: 28, y: 18, rotate: 3 },
      restRotate: 1.4,
    },
    'corner-mounts': {
      frameClass: 'bg-[#F3E9DB] p-4 sm:p-5 border border-[#8C6F56]/30',
      initialOffset: { x: 0, y: 30, rotate: -2 },
      restRotate: -1,
      showCorners: true,
    },
    'gallery-mat': {
      frameClass: 'bg-[#FCF8F2] p-4 sm:p-6 border border-[#8C6F56]/35',
      initialOffset: { x: -18, y: 28, rotate: 2 },
      restRotate: 0.8,
    },
    'tall-keepsake': {
      frameClass: 'bg-[#F5EBDC] p-3 sm:p-4 border border-[#8C6F56]/32',
      initialOffset: { x: 20, y: 26, rotate: -3 },
      restRotate: -1.4,
      showCorners: true,
    },
    'stack-peek': {
      frameClass: 'bg-[#FCF8F2] p-3 pb-10 sm:p-3.5 sm:pb-11 border border-[#8C6F56]/28',
      initialOffset: { x: -34, y: 14, rotate: 6 },
      restRotate: 2.3,
      showStamp: true,
    },
    'archival-vignette': {
      frameClass: 'bg-[#EADBC8] p-4 sm:p-5 border border-[#8C6F56]/38',
      initialOffset: { x: 18, y: 22, rotate: -2.5 },
      restRotate: -0.9,
    },
    'landscape-postcard': {
      frameClass: 'bg-[#FCF8F2] p-3.5 sm:p-5 border border-[#8C6F56]/32',
      initialOffset: { x: 0, y: 28, rotate: 0 },
      restRotate: 0,
      showCorners: true,
    },
    'scrapbook-overlap': {
      frameClass: 'bg-[#F6EDE0] p-3.5 pb-10 sm:p-4 sm:pb-11 border border-[#8C6F56]/30',
      initialOffset: { x: -20, y: 26, rotate: 4 },
      restRotate: 1.8,
      showTape: true,
      showBotanical: true,
    },
    'heirloom-finale': {
      frameClass: 'bg-[#FCF8F2] p-4 sm:p-6 border border-[#7E4145]/35',
      initialOffset: { x: 0, y: 32, rotate: 0 },
      restRotate: 0,
      showCorners: true,
    },
  };

  const config = variantConfig[photo.variant];
  const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <motion.figure
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              x: config.initialOffset.x,
              y: config.initialOffset.y,
              rotate: config.initialOffset.rotate,
            }
      }
      animate={
        isRevealed || reducedMotion
          ? {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: reducedMotion ? 0 : config.restRotate,
            }
          : {
              opacity: 0.12,
              x: config.initialOffset.x,
              y: config.initialOffset.y,
              rotate: config.initialOffset.rotate,
            }
      }
      transition={{ duration: reducedMotion ? 0 : 0.95, delay: reducedMotion ? 0 : 0.16, ease: revealEase }}
      className="relative mx-auto w-full"
    >
      {config.showTape && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-20 -translate-x-1/2 -rotate-2 border border-[#8C6F56]/20 bg-[#E8D9C5]/80"
        />
      )}

      {config.showBotanical && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 right-0 z-0 h-24 w-24 text-[#8C6F56]/35 sm:-bottom-7 sm:-right-5 sm:h-28 sm:w-28"
          viewBox="0 0 120 120"
          fill="none"
        >
          <path
            d="M22 106 C42 74, 62 46, 98 18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M46 76 C30 70, 24 58, 34 48 C44 52, 48 64, 46 76 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="#C58F91"
            fillOpacity="0.18"
          />
          <path
            d="M68 50 C82 52, 92 44, 90 32 C78 32, 70 40, 68 50 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="#C58F91"
            fillOpacity="0.18"
          />
        </svg>
      )}

      <div className={`shadow-photo relative z-10 rounded-[2px] ${config.frameClass}`}>
        {config.showCorners && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-2 z-20 h-4 w-4 border-l-2 border-t-2 border-[#46352D]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 z-20 h-4 w-4 border-r-2 border-t-2 border-[#46352D]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-b-2 border-l-2 border-[#46352D]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 z-20 h-4 w-4 border-b-2 border-r-2 border-[#46352D]/65"
            />
          </>
        )}

        {config.showStamp && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1 z-20 flex h-11 w-11 rotate-12 items-center justify-center rounded-full border border-dashed border-[#8E4F53]/65 bg-[#FCF8F2]/92 font-serif text-[11px] tracking-widest text-[#6B503B] sm:-right-3 sm:-top-3 sm:h-12 sm:w-12"
          >
            NO. {letter.number}
          </span>
        )}

        {loadState === 'error' ? (
          <div
            className={`relative flex w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[1px] bg-[#EFE4D4] px-6 text-center ${aspectClass}`}
          >
            <p className="font-serif text-base text-[#46352D]">
              Foto kenangan belum dapat dimuat.
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-[#7E4145] bg-[#FCF8F2] px-4 py-2 text-sm font-medium text-[#46352D] transition-colors hover:bg-[#E8D9C5] active:scale-[0.98]"
            >
              <RotateCw aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              Muat ulang foto
            </button>
          </div>
        ) : (
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Perbesar foto kenangan Surat ${letter.number}: ${photo.caption}`}
            className={`group relative block w-full overflow-hidden rounded-[1px] bg-[#E8D9C5] text-left transition-transform duration-300 active:scale-[0.99] ${aspectClass}`}
          >
            {loadState === 'loading' && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 flex items-center justify-center bg-[#E8D9C5] px-4 text-center"
              >
                <span className="font-serif text-sm italic text-[#6B503B]">
                  Memuat kenangan...
                </span>
              </div>
            )}

            <img
              src={imgSrc}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              alt={photo.alt}
              onLoad={() => setLoadState('loaded')}
              onError={() => setLoadState('error')}
              style={{ objectPosition: photo.objectPosition }}
              className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
                loadState === 'loaded' ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(46,33,27,0.12)]"
            />
          </button>
        )}

        <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
          <span className="font-hand text-lg leading-tight text-[#46352D] sm:text-xl">
            {photo.caption}
          </span>
          <span className="font-serif shrink-0 text-xs tracking-[0.14em] text-[#6B503B]">
            #{letter.number}
          </span>
        </figcaption>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={handleCloseLightbox}
        onClick={(event) => {
          if (event.target === dialogRef.current) handleCloseLightbox();
        }}
        aria-label={`Foto kenangan Surat ${letter.number}`}
        className="photo-lightbox m-auto max-h-[92dvh] w-[min(92vw,860px)] rounded-[4px] border border-[#8C6F56]/45 bg-[#FCF8F2] p-3 text-[#46352D] shadow-2xl sm:p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#8C6F56]/25 pb-2.5">
          <p className="font-serif text-base font-medium text-[#46352D] sm:text-lg">
            Surat {letter.number}: {photo.caption}
          </p>
          <button
            type="button"
            onClick={handleCloseLightbox}
            aria-label="Tutup pratinjau foto"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#8C6F56]/40 bg-[#F8F1E7] text-[#46352D] transition-colors hover:bg-[#E8D9C5] active:scale-95"
          >
            <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex max-h-[74dvh] items-center justify-center overflow-hidden bg-[#EFE4D4] p-2">
          <img
            src={imgSrc}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            className="max-h-[70dvh] w-auto max-w-full object-contain"
          />
        </div>
      </dialog>
    </motion.figure>
  );
}
