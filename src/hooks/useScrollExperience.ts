import { useCallback, useEffect, useState } from 'react';
import { LETTERS } from '../data/letters';

export interface ScrollExperienceState {
  activeLetterIndex: number;
  scrollProgress: number;
  prefersReducedMotion: boolean;
  ambientPaused: boolean;
  toggleAmbientMotion: () => void;
  scrollToTarget: (elementId: string) => void;
}

export function useScrollExperience(enabled: boolean): ScrollExperienceState {
  const [activeLetterIndex, setActiveLetterIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [ambientPaused, setAmbientPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(query.matches);
    syncPreference();
    query.addEventListener('change', syncPreference);
    return () => query.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setScrollProgress(0);
      setActiveLetterIndex(0);
      return;
    }

    const syncFromScroll = () => {
      const journeyRoot = document.getElementById('letters-journey');
      if (!journeyRoot) return;

      const rect = journeyRoot.getBoundingClientRect();
      const totalScrollable = Math.max(1, journeyRoot.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
      setScrollProgress(scrolled / totalScrollable);

      const anchorLine = window.innerHeight * 0.42;
      let currentIdx = 0;

      for (let i = 0; i < LETTERS.length; i += 1) {
        const node = document.getElementById(LETTERS[i].id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= anchorLine) {
          currentIdx = i;
        }
      }

      setActiveLetterIndex(currentIdx);
    };

    syncFromScroll();
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll, { passive: true });
    window.addEventListener('hashchange', syncFromScroll);

    return () => {
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
      window.removeEventListener('hashchange', syncFromScroll);
    };
  }, [enabled]);

  const toggleAmbientMotion = useCallback(() => {
    setAmbientPaused((prev) => !prev);
  }, []);

  const scrollToTarget = useCallback(
    (elementId: string) => {
      const targetIdx = LETTERS.findIndex((item) => item.id === elementId);
      if (targetIdx !== -1) setActiveLetterIndex(targetIdx);

      const el = document.getElementById(elementId);
      if (!el) return;
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [prefersReducedMotion]
  );

  return {
    activeLetterIndex,
    scrollProgress,
    prefersReducedMotion,
    ambientPaused,
    toggleAmbientMotion,
    scrollToTarget,
  };
}
