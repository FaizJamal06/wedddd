/**
 * Drifting petals on a 2D canvas (Scene 2–3). Low count by design. The loop runs only while the canvas is on
 * screen and the tab is visible. Returns a stop function.
 */
export function startPetals(canvas: HTMLCanvasElement, count: number): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx || count <= 0) return () => {};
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

  const colors = ['#e8a39c', '#f2b33d', '#d98a84', '#f6d7a8', '#e8961e'];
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
      const s = p.s;
      ctx.save();
      ctx.translate(p.x + Math.sin(p.ph) * p.sway, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.cos(p.ph * 1.7), 1); // tumbling
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.8, -s * 0.4, s * 0.5, s * 0.7, 0, s);
      ctx.bezierCurveTo(-s * 0.5, s * 0.7, -s * 0.8, -s * 0.4, 0, -s);
      ctx.fill();
      ctx.restore();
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

  return () => {
    halt();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('resize', resize);
  };
}
