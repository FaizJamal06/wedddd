/**
 * Drifting marigold and rose petals on a 2D canvas (Scene 2–3). Low count by design. The loop runs only while the
 * canvas is on screen and the tab is visible. `burst` throws a handful from given points (canvas px) that arc
 * up, fall and fade; they're dropped after 2.4 s. Returns { stop, burst }.
 */
export interface Petals {
  stop: () => void;
  burst: (from: [number, number][], perPoint: number) => void;
}
export function startPetals(canvas: HTMLCanvasElement, count: number): Petals {
  const ctx = canvas.getContext('2d');
  if (!ctx || count <= 0) return { stop: () => {}, burst: () => {} };
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let w = 0;
  let h = 0;
  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const colors = ['#e8a39c', '#f2b33d', '#c8474c', '#f6d7a8', '#e8961e', '#d6608f'];
  const spawn = (above: boolean) => ({
    x: Math.random() * w,
    y: above ? -Math.random() * h * 0.9 - 12 : -16, // enter from above, never pop in mid-screen
    s: 5 + Math.random() * 6,
    vy: 22 + Math.random() * 26,
    sway: 12 + Math.random() * 22,
    ph: Math.random() * 6.28,
    rot: Math.random() * 6.28,
    vr: (Math.random() - 0.5) * 1.4,
    c: colors[Math.floor(Math.random() * colors.length)],
  });
  const petals = Array.from({ length: count }, () => spawn(true));
  type Flung = ReturnType<typeof spawn> & { vx: number; age: number };
  let flung: Flung[] = [];
  const draw = (p: { s: number; rot: number; ph: number; c: string }, x: number, y: number, alpha: number) => {
    const s = p.s;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.rot);
    ctx.scale(Math.cos(p.ph * 1.7), 1); // tumbling
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.c;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.8, -s * 0.4, s * 0.5, s * 0.7, 0, s);
    ctx.bezierCurveTo(-s * 0.5, s * 0.7, -s * 0.8, -s * 0.4, 0, -s);
    ctx.fill();
    ctx.restore();
  };

  let raf = 0;
  let last = 0;
  let onScreen = true;
  const frame = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.y += p.vy * dt;
      p.ph += dt * 0.9;
      p.rot += p.vr * dt;
      if (p.y > h + 20) Object.assign(p, spawn(false));
      draw(p, p.x + Math.sin(p.ph) * p.sway, p.y, 0.85);
    }
    if (flung.length) {
      flung = flung.filter((p) => (p.age += dt) < 2.4);
      for (const p of flung) {
        p.vy += 140 * dt; // gravity, softened by the air
        p.vx *= 1 - dt * 1.2;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.ph += dt * 2.4;
        p.rot += p.vr * dt * 3;
        draw(p, p.x, p.y, 0.9 * Math.min(1, (2.4 - p.age) / 0.8));
      }
    }
    raf = requestAnimationFrame(frame);
  };
  const run = () => {
    if (raf || !onScreen || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const halt = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen) run();
    else halt();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden ? halt() : run());
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('resize', resize);
  run();

  return {
    stop: () => {
      halt();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', resize);
    },
    burst: (from, perPoint) => {
      for (const [x, y] of from)
        for (let i = 0; i < perPoint; i++) {
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2; // mostly upward, fanning out
          const v = 70 + Math.random() * 90;
          flung.push({ ...spawn(false), x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, s: 4 + Math.random() * 4 });
        }
    },
  };
}
