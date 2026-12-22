import { Pause, Play, RotateCw, Volume2, VolumeX } from 'lucide-react';
import { type AudioControllerState } from '../hooks/useAudioController';

interface AudioPlayerProps {
  audio: AudioControllerState;
  ambientPaused: boolean;
  prefersReducedMotion: boolean;
  onToggleAmbient: () => void;
}

export function AudioPlayer({
  audio,
  ambientPaused,
  prefersReducedMotion,
  onToggleAmbient,
}: AudioPlayerProps) {
  const statusLabel = (() => {
    switch (audio.status) {
      case 'scheduled':
        return `Musik mulai dalam ${audio.secondsUntilMusic} dtk`;
      case 'loading':
        return 'Memuat lagu...';
      case 'playing':
        return audio.isMuted ? 'Potret (Senyap)' : 'Potret, Bunda';
      case 'blocked':
        return 'Musik siap diputar';
      case 'error':
        return 'Audio gagal dimuat';
      default:
        return 'Potret, Bunda';
    }
  })();

  const showCompactStatusOnMobile =
    audio.status === 'scheduled' ||
    audio.status === 'loading' ||
    audio.status === 'blocked' ||
    audio.status === 'error';

  return (
    <aside
      aria-label="Kontrol musik dan gerak latar"
      className="fixed bottom-3 right-3 z-40 max-w-[calc(100vw-1.5rem)] pb-[env(safe-area-inset-bottom)] sm:bottom-4 sm:right-4"
    >
      {/* Single frosted stationery surface in the UI (R-10 dose cap) */}
      <div className="shadow-paper flex flex-wrap items-center gap-1.5 rounded-[4px] border border-[#8C6F56]/45 bg-[#FCF8F2]/94 px-2 py-1.5 text-[#46352D] backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-2">
        {audio.status === 'blocked' && (
          <button
            type="button"
            onClick={audio.resumeBlockedAudio}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-[#7E4145] bg-[#7E4145] px-3 py-1.5 text-sm font-medium text-[#F8F1E7] transition-colors hover:bg-[#663337] active:scale-[0.98]"
          >
            <Volume2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            Aktifkan musik
          </button>
        )}

        {audio.status === 'error' && (
          <button
            type="button"
            onClick={audio.retryAudio}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] border border-[#7E4145] bg-[#F8F1E7] px-3 py-1.5 text-xs font-medium text-[#46352D] transition-colors hover:bg-[#E8D9C5]"
          >
            <RotateCw aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            Coba lagi
          </button>
        )}

        <button
          type="button"
          onClick={audio.toggleMute}
          aria-pressed={audio.isMuted}
          aria-label={audio.isMuted ? 'Nyalakan suara musik' : 'Senyapkan suara musik'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#8C6F56]/35 bg-[#F8F1E7] text-[#46352D] transition-colors hover:bg-[#E8D9C5] active:scale-95"
        >
          {audio.isMuted ? (
            <VolumeX aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Volume2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>

        <div
          className={`flex-col justify-center pr-1 ${
            showCompactStatusOnMobile ? 'flex' : 'hidden sm:flex'
          }`}
        >
          <span
            aria-live="polite"
            className="font-serif text-xs font-medium leading-tight text-[#46352D] sm:text-sm"
          >
            {statusLabel}
          </span>
          <div className="mt-1 hidden items-center gap-2 sm:flex">
            <label htmlFor="music-volume-slider" className="sr-only">
              Volume musik latar
            </label>
            <input
              id="music-volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={audio.isMuted ? 0 : audio.volume}
              onChange={(event) => audio.setVolume(parseFloat(event.target.value))}
              className="audio-slider w-20"
            />
          </div>
        </div>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={onToggleAmbient}
            aria-pressed={ambientPaused}
            aria-label={
              ambientPaused
                ? 'Lanjutkan gerak partikel latar'
                : 'Jeda gerak partikel latar'
            }
            title={ambientPaused ? 'Lanjutkan partikel latar' : 'Jeda partikel latar'}
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-[3px] border border-[#8C6F56]/35 bg-[#F8F1E7] px-2.5 text-xs font-medium text-[#46352D] transition-colors hover:bg-[#E8D9C5] active:scale-95"
          >
            {ambientPaused ? (
              <Play aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <Pause aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span className="hidden md:inline">
              {ambientPaused ? 'Gerak dijeda' : 'Jeda gerak'}
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
