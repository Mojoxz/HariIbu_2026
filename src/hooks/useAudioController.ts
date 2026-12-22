import { useCallback, useEffect, useRef, useState } from 'react';

export type AudioStatus =
  | 'idle'
  | 'scheduled'
  | 'loading'
  | 'playing'
  | 'blocked'
  | 'error';

const MUSIC_DELAY_MS = 18000;
const AUDIO_SRC = '/audio/potret.mp3';

export interface AudioControllerState {
  status: AudioStatus;
  volume: number;
  isMuted: boolean;
  secondsUntilMusic: number;
  hasStarted: boolean;
  startExperienceAudio: () => void;
  setVolume: (nextVolume: number) => void;
  toggleMute: () => void;
  resumeBlockedAudio: () => void;
  retryAudio: () => void;
}

export function useAudioController(): AudioControllerState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const scheduledOnceRef = useRef(false);
  const hasPlayedOnceRef = useRef(false);
  const volumeRef = useRef(0.72);
  const mutedRef = useRef(false);

  const [status, setStatus] = useState<AudioStatus>('idle');
  const [volume, setVolumeState] = useState(0.72);
  const [isMuted, setIsMuted] = useState(false);
  const [secondsUntilMusic, setSecondsUntilMusic] = useState(18);
  const [hasStarted, setHasStarted] = useState(false);

  const ensureAudioElement = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(AUDIO_SRC);
    audio.preload = 'auto';
    audio.loop = true;
    audio.volume = volumeRef.current;

    audio.addEventListener('error', () => {
      setStatus('error');
    });

    audioRef.current = audio;
    return audio;
  }, []);

  const beginPlaybackFromStart = useCallback(async () => {
    if (hasPlayedOnceRef.current) return;
    const audio = ensureAudioElement();

    if (audio.error) {
      setStatus('error');
      return;
    }

    try {
      setStatus('loading');
      audio.currentTime = 0;
      audio.muted = mutedRef.current;
      audio.volume = mutedRef.current ? 0 : volumeRef.current;
      await audio.play();
      hasPlayedOnceRef.current = true;
      setHasStarted(true);
      setSecondsUntilMusic(0);
      setStatus('playing');
    } catch (error) {
      const err = error as DOMException | undefined;
      if (err?.name === 'NotAllowedError') {
        setStatus('blocked');
      } else {
        setStatus('error');
      }
    }
  }, [ensureAudioElement]);

  // Unlock the HTMLAudioElement during the initial click so playback still succeeds 18 seconds later.
  const unlockAudioOnGesture = useCallback((audio: HTMLAudioElement) => {
    audio.muted = true;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = mutedRef.current;
        })
        .catch(() => {
          audio.muted = mutedRef.current;
        });
    }
  }, []);

  const startExperienceAudio = useCallback(() => {
    if (scheduledOnceRef.current) return;
    scheduledOnceRef.current = true;

    const audio = ensureAudioElement();
    unlockAudioOnGesture(audio);

    startedAtRef.current = performance.now();
    setStatus('scheduled');
    setSecondsUntilMusic(18);

    countdownIntervalRef.current = window.setInterval(() => {
      if (startedAtRef.current === null) return;
      const elapsed = performance.now() - startedAtRef.current;
      const remaining = Math.max(0, Math.ceil((MUSIC_DELAY_MS - elapsed) / 1000));
      setSecondsUntilMusic(remaining);
      if (remaining === 0 && countdownIntervalRef.current !== null) {
        window.clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    }, 250);

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      void beginPlaybackFromStart();
    }, MUSIC_DELAY_MS);
  }, [beginPlaybackFromStart, ensureAudioElement, unlockAudioOnGesture]);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    volumeRef.current = clamped;
    setVolumeState(clamped);

    const nextMuted = clamped === 0;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      audioRef.current.volume = clamped;
    }
  }, []);

  const toggleMute = useCallback(() => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      if (!nextMuted && volumeRef.current === 0) {
        volumeRef.current = 0.65;
        setVolumeState(0.65);
        audioRef.current.volume = 0.65;
      }
    }
  }, []);

  const resumeBlockedAudio = useCallback(() => {
    void beginPlaybackFromStart();
  }, [beginPlaybackFromStart]);

  const retryAudio = useCallback(() => {
    const audio = ensureAudioElement();
    audio.load();
    hasPlayedOnceRef.current = false;
    void beginPlaybackFromStart();
  }, [beginPlaybackFromStart, ensureAudioElement]);

  // If autoplay was rejected at second 18, resume silently on the reader's next interaction.
  useEffect(() => {
    if (status !== 'blocked') return;

    const unlockLater = () => {
      void beginPlaybackFromStart();
    };

    window.addEventListener('pointerdown', unlockLater, { once: true, passive: true });
    window.addEventListener('keydown', unlockLater, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockLater);
      window.removeEventListener('keydown', unlockLater);
    };
  }, [status, beginPlaybackFromStart]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (countdownIntervalRef.current !== null) {
        window.clearInterval(countdownIntervalRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  return {
    status,
    volume,
    isMuted,
    secondsUntilMusic,
    hasStarted,
    startExperienceAudio,
    setVolume,
    toggleMute,
    resumeBlockedAudio,
    retryAudio,
  };
}
