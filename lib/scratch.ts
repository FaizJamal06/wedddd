/**
 * Scratch-to-reveal on a canvas (Scene 6). Coverage is tracked on a 24×24 grid of the card, marked from the brush
 * path itself, so there's no per-move getImageData readback. markBrush is pure (tested in scripts/check.ts).
 */

export const GRID = 24;

/** Marks every grid cell whose centre lies under a round brush at (x, y). Returns how many cells were newly marked. */
export function markBrush(hit: Uint8Array, w: number, h: number, x: number, y: number, radius: number): number {
  const cw = w / GRID;
  const ch = h / GRID;
  let added = 0;
  const i0 = Math.max(0, Math.floor((x - radius) / cw));
  const i1 = Math.min(GRID - 1, Math.floor((x + radius) / cw));
  const j0 = Math.max(0, Math.floor((y - radius) / ch));
  const j1 = Math.min(GRID - 1, Math.floor((y + radius) / ch));
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      const k = j * GRID + i;
      if (hit[k]) continue;
      if (Math.hypot((i + 0.5) * cw - x, (j + 0.5) * ch - y) <= radius) {
        hit[k] = 1;
        added++;
      }
    }
  return added;
}

/**
 * Wires pointer scratching to `canvas` (already painted, ctx scaled to CSS px). Calls onDone once coverage reaches
 * `threshold`. Mouse, touch and pen all arrive as pointer events. Returns a cleanup function.
 */
export function scratchable(
  canvas: HTMLCanvasElement,
  { brush = 28, threshold = 0.6, onStart, onDone }: { brush?: number; threshold?: number; onStart?: () => void; onDone: () => void },
): () => void {
  const ctx = canvas.getContext('2d')!;
  const hit = new Uint8Array(GRID * GRID);
  let count = 0;
  let last: [number, number] | null = null;
  let down = false;
  let started = false;
  let finished = false;

  const local = (e: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const stroke = ([x, y]: [number, number]) => {
    const [lx, ly] = last ?? [x, y];
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brush;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    const { width: w, height: h } = canvas.getBoundingClientRect();
    const steps = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / 6));
    for (let k = 1; k <= steps; k++) count += markBrush(hit, w, h, lx + ((x - lx) * k) / steps, ly + ((y - ly) * k) / steps, brush / 2);
    last = [x, y];
    if (!finished && count / hit.length >= threshold) {
      finished = true;
      onDone();
    }
  };
  const onDown = (e: PointerEvent) => {
    if (finished) return;
    down = true;
    last = null;
    canvas.setPointerCapture(e.pointerId);
    if (!started) (started = true), onStart?.();
    stroke(local(e));
  };
  const onMove = (e: PointerEvent) => down && !finished && stroke(local(e));
  const onUp = () => {
    down = false;
    last = null;
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  return () => {
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
  };
}
