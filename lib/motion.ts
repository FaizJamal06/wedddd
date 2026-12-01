'use client';
/**
 * The one place GSAP is set up. Scenes import gsap from here, never from 'gsap' directly, so plugins are
 * registered once. Only core + ScrollTrigger ship up front; a scene that needs another plugin imports it lazily.
 */
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type Lenis from 'lenis';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
  // In-app browsers resize the viewport as the URL bar moves; don't re-measure pins on every resize.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Named eases from DESIGN.md §8. `play` is for buttons, confetti and the stamp only. */
export const ease = {
  heavy: 'power3.inOut',
  swing: 'power1.inOut', // the gate doors (quadratic; GSAP's power2 is cubic): visibly moving ~100 ms after they start
  fabric: 'sine.inOut',
  settle: 'power2.out',
  ink: 'power1.inOut',
  light: 'expo.out',
  play: 'back.out(1.6)',
} as const;

export type Tier = 'low' | 'high';

/** Decided once at boot: low halves particles, drops margin parallax, uses static foil. */
export function getTier(): Tier {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (n.hardwareConcurrency ?? 8) <= 4 || (n.deviceMemory ?? 8) <= 4 || n.connection?.saveData ? 'low' : 'high';
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
const isClosed = () => !!document.querySelector('.inv[data-opening="closed"]');

/**
 * Ends the opening's scroll lock. The lock itself is CSS (`html:has(.inv[data-opening=closed])`), so it holds
 * before hydration too. Attributes are flipped on the DOM directly, so no React re-render lands mid-animation.
 */
export function unlockScroll(): void {
  document.querySelector('.inv')?.setAttribute('data-opening', 'open');
  document.querySelectorAll<HTMLElement>('[data-stop][inert]').forEach((el) => (el.inert = false));
  lenis?.start();
  // Only a mouse/trackpad page gains a scrollbar here, which changes the width and so every trigger. On a phone the
  // full refresh (several hundred ms at 4× CPU) bought nothing; Invitation.tsx re-measures if the page ever resizes.
  if (matchMedia('(pointer: fine)').matches) ScrollTrigger.refresh();
}

/** Lenis on desktop wheel only, loaded lazily so phones never download it. Touch keeps native scrolling. */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;
    let tick: ((t: number) => void) | null = null;
    let alive = true;
    import('lenis').then(({ default: Lenis }) => {
      if (!alive) return;
      lenis = new Lenis({ autoRaf: false });
      if (isClosed()) lenis.stop();
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    });
    return () => {
      alive = false;
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

export { gsap, ScrollTrigger, useGSAP };
