/**
 * A look direction for the names scene's parallax, normalised to −1..1 on each axis: device tilt on phones, the
 * mouse on desktop. iOS needs permission, which must be asked inside a user gesture, so requestTilt() is called
 * from the gate tap. Where tilt is refused or missing, nothing is fed and the stage keeps its scroll parallax.
 */

type Orientation = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<'granted' | 'denied'> };

/** Asks iOS for motion access. Call synchronously from a click/tap handler; a no-op everywhere else. */
export function requestTilt(): void {
  const D = (typeof DeviceOrientationEvent !== 'undefined' ? DeviceOrientationEvent : undefined) as Orientation | undefined;
  D?.requestPermission?.().catch(() => {}); // a refusal, or a call outside a gesture, just means no tilt
}

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/** Calls `apply(x, y)` as the pointer or the phone moves. Returns a cleanup. */
export function startTilt(apply: (x: number, y: number) => void): () => void {
  if (matchMedia('(pointer: fine)').matches) {
    const move = (e: PointerEvent) => apply((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }
  let base: number | null = null; // how the phone was held when the scene began
  const orient = (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return;
    base ??= e.beta;
    apply(clamp(e.gamma / 30), clamp((e.beta - base) / 30));
  };
  addEventListener('deviceorientation', orient);
  return () => removeEventListener('deviceorientation', orient);
}
