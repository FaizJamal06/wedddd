'use client';
/**
 * Scenes 0–3 (STORYBOARD.md): preloader → gate → strand curtain + stage → names.
 * The names sit in a carved sandstone jharokha with marigold strands, over three depth layers (chhatris, mandap,
 * flowers) that drift with device tilt or the mouse. Petals, dust motes and the mandap's diyas keep it alive;
 * when the second name lands, a shimmer crosses both names, the strands throw petals, the light lifts, and a pair
 * of parakeets crosses once.
 * One master timeline, built ahead of the tap so the names are measured in their final font and language.
 * The gate is never dead: the inline script in app/layout.tsx remembers taps made before hydration, and the
 * seal shows a loading shimmer until this component marks it ready.
 */
import { useEffect, useRef, type CSSProperties } from 'react';
import { wedding } from '@/content/wedding';
import { ease, getTier, gsap, prefersReducedMotion, ScrollTrigger, unlockScroll, useGSAP } from '@/lib/motion';
import { startPetals, type Petals } from '@/lib/petals';
import { requestTilt, startTilt } from '@/lib/tilt';
import { writeOn } from '@/lib/write';
import { Slot, useEnv } from '../env';
import { useLang } from '../lang';
import * as A from '../art/opening';
import * as N from '../art/names';
import './opening.css';

interface Kft {
  tapped: number;
  skip: number;
  ready: number;
  unlock: (src?: string | null) => void;
  ctx?: AudioContext;
  gain?: GainNode;
}
declare global {
  interface Window {
    __kft?: Kft;
  }
}

const { partner1, partner2, initials } = wedding.couple;
const strandIdx = Array.from({ length: A.STRAND_COUNT }, (_, i) => i);
const motes = Array.from({ length: 10 }, (_, i) => ({
  '--x': `${(i % 2 ? 1 : -1) * (3 + ((i * 7) % 9))}px`,
  '--y': `${30 + ((i * 13) % 45)}%`,
  '--dx': `${((i % 3) - 1) * 6}px`,
  '--d': `${(i * 0.53) % 5}s`,
})) as CSSProperties[];
/** Dust motes in the dawn shafts (half of them on the low tier, see .op.low). */
const dust = Array.from({ length: 10 }, (_, i) => ({
  '--x': `${24 + ((i * 37) % 52)}%`,
  '--y': `${14 + ((i * 23) % 44)}%`,
  '--dx': `${((i % 3) - 1) * 14}px`,
  '--d': `${(-i * 1.37) % 9}s`,
  '--t': `${8 + (i % 4) * 1.5}s`,
})) as CSSProperties[];
/** The marigold strands hanging from the window's eave: [side, left in cqw, length in % of the window]. */
const winStrands = [
  ['l', 5, 58],
  ['l', 15.5, 34],
  ['r', 5, 58],
  ['r', 15.5, 34],
] as const;

/** Fades the unlocked track in. No-op without a track; the full music system (toggle, pause when hidden) is step 4. */
function fadeInMusic(delay: number) {
  const k = window.__kft;
  if (!k?.ctx || !k.gain) return;
  const t = k.ctx.currentTime + delay;
  k.gain.gain.cancelScheduledValues(t);
  k.gain.gain.setValueAtTime(0, t);
  k.gain.gain.linearRampToValueAtTime(0.6, t + 2.5);
}

export default function Opening() {
  const root = useRef<HTMLDivElement>(null);
  const { t, s, lang } = useLang();
  const { music } = useEnv();
  const phase = useRef<'closed' | 'opening' | 'open'>('closed');
  const master = useRef<gsap.core.Timeline | null>(null);
  const done = useRef<{ unlocked?: boolean; scroll?: boolean; petals?: Petals; stopTilt?: () => void }>({});
  const { contextSafe } = useGSAP({ scope: root });

  const $ = (sel: string) => root.current!.querySelector<HTMLElement>(sel)!;
  const $$ = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, root.current);

  /* ----- end-state pieces, each idempotent; the timeline calls them on cue, skip calls them all ----- */

  const unlock = () => {
    if (done.current.unlocked) return;
    done.current.unlocked = true;
    unlockScroll();
  };

  const petals = () => {
    if (done.current.petals || prefersReducedMotion()) return;
    done.current.petals = startPetals($('.petals') as unknown as HTMLCanvasElement, getTier() === 'low' ? 6 : 14);
  };

  /** The payoff's petal burst, thrown from the bottom of each window strand. */
  const burst = () => {
    const c = $('.petals').getBoundingClientRect();
    const from = $$('.jw-strand').map((el) => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2 - c.left, r.bottom - c.top] as [number, number];
    });
    done.current.petals?.burst(from, getTier() === 'low' ? 2 : 5);
  };

  /** Depth drift from tilt or the mouse: the back moves least, the flowers most; the names never move. */
  const tilt = () => {
    if (done.current.stopTilt || prefersReducedMotion()) return;
    const stage = $('.op-stage');
    const movers = (
      [
        ['.tilt-back', 8, 4],
        ['.tilt-mid', 14, 6],
        ['.tilt-front', 26, 10],
      ] as const
    ).map(([sel, dx, dy]) => {
      const el = $(sel);
      return { x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }), dx, dy };
    });
    done.current.stopTilt = startTilt((x, y) => {
      if (!stage.classList.contains('live')) return; // off screen: let it rest
      for (const m of movers) m.x(-x * m.dx), m.y(-y * m.dy);
    });
  };

  const scrollOut = () => {
    if (done.current.scroll) return;
    done.current.scroll = true;
    const trigger = $('.op-stage');
    const st = () => ({ trigger, start: 'top top', end: 'bottom top', scrub: true });
    gsap.to('.layer-back', { y: () => innerHeight * 0.4, ease: 'none', scrollTrigger: st() });
    gsap.to('.layer-front', { y: () => -innerHeight * 0.3, ease: 'none', scrollTrigger: st() });
    gsap.to('.strands', { y: () => -innerHeight * 0.5, ease: 'none', scrollTrigger: st() });
    gsap.to('.n-block', { autoAlpha: 0, ease: 'none', scrollTrigger: { trigger, start: '35% top', end: '80% top', scrub: true } });
    ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', toggleClass: { targets: trigger, className: 'live' } });
    ScrollTrigger.create({
      trigger,
      start: 'top+=8 top',
      once: true,
      onEnter: () => {
        $('.scroll-cue').classList.remove('on');
        gsap.to('.scroll-cue', { autoAlpha: 0, duration: 0.4 });
      },
    });
  };

  const finish = () => {
    phase.current = 'open';
    unlock();
    petals();
    scrollOut();
    tilt();
    // Keyboard users were on the seal, which is gone: hand focus to the names.
    if (!document.activeElement || document.activeElement === document.body || $('.gate').contains(document.activeElement))
      $('.n-names').focus({ preventScroll: true });
  };

  /* ----- timelines ----- */

  /**
   * Strand displacements: gather each strand to its side, outermost first, like a tied-back curtain. On a phone
   * the gateway is the whole screen, so the bunch tucks partly past the edge and stays clear of the text.
   */
  const strandOffsets = () => {
    const P = $('.strands').clientWidth;
    const N = A.STRAND_COUNT;
    const edge = P >= innerWidth - 1 ? -0.025 : 0.02;
    return strandIdx.map((i) => {
      const from = ((i + 0.5) / N) * P;
      const to = i < N / 2 ? P * (edge + i * 0.008) : P * (1 - edge - (N - 1 - i) * 0.008);
      return to - from;
    });
  };

  const buildFull = () => {
    const tl = gsap.timeline({ paused: true });
    if (getTier() === 'low') gsap.set('.gate-spill', { display: 'none' }); // a full-screen blended layer; the bloom carries it alone

    // Scene 1 · the gate (t = 0 at tap). The latch releases within 100 ms (both doors spring 3 px apart and stay),
    // then the doors swing on the lighter `swing` ease so they're visibly moving by ~250 ms.
    tl.to('.seal-btn', { scale: 0.96, duration: 0.08, ease: ease.settle }, 0)
      .to('.gate-ui', { autoAlpha: 0, duration: 0.3 }, 0)
      .to('.door-l', { x: -3, duration: 0.06, ease: 'power3.out' }, 0.03)
      .to('.door-r', { x: 3, duration: 0.06, ease: 'power3.out' }, 0.03)
      .to('.seal-half.l', { x: -6, rotation: -8, duration: 0.34, ease: ease.play }, 0.08)
      .to('.seal-half.r', { x: 6, rotation: 8, duration: 0.34, ease: ease.play }, 0.08)
      .call(() => navigator.vibrate?.(10), undefined, 0.03)
      .to('.seal-half', { y: 40, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0.2)
      .to('.thread', { y: 30, rotation: 4, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0.2)
      .to('.gate-seam', { autoAlpha: 0, duration: 0.25 }, 0.12)
      .to('.door-l', { rotationY: 105, duration: 1.5, ease: ease.swing }, 0.12)
      .to('.door-r', { rotationY: -105, duration: 1.5, ease: ease.swing }, 0.12)
      .to('.door-shade', { opacity: 0.35, duration: 1.5, ease: ease.swing }, 0.12)
      .to('.gate', { scale: 1.12, duration: 2, ease: 'power2.inOut' }, 0.12)
      .fromTo('.gate-bloom', { scale: 0.2 }, { scale: 1.6, duration: 1.25, ease: ease.light }, 0.3)
      .to('.gate-bloom', { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0.3)
      .to('.gate-bloom', { opacity: 0.55, duration: 0.85, ease: 'power1.inOut' }, 0.7)
      .to('.gate-spill', { opacity: 0.7, duration: 0.4, ease: 'power1.out' }, 0.3)
      .to('.gate-spill', { opacity: 0.3, duration: 0.85, ease: 'power1.inOut' }, 0.7)
      .to('.gate', { autoAlpha: 0, duration: 0.5, ease: 'power1.out' }, 1.55)
      .set('.gate', { display: 'none' }, 2.05);

    // Scene 2 · strands part from the centre outward, the stage settles at depth-relative rates
    const dx = strandOffsets();
    const mid = (A.STRAND_COUNT - 1) / 2;
    $$('.strand').forEach((el, i) => {
      const at = 1.5 + Math.abs(i - mid) * 0.045;
      const d = Math.sign(dx[i]); // the bottom trails behind the top
      tl.to(el, { x: dx[i], duration: 0.9, ease: ease.heavy }, at).to(
        el,
        { keyframes: { rotation: [0, 6 * d, -4 * d, 2 * d, 0], easeEach: 'sine.inOut' }, duration: 2.1, ease: 'none' },
        at,
      );
    });
    tl.call(() => $('.op-stage').classList.add('live'), undefined, 1.4) // diyas, motes and rays wake as the stage shows
      .fromTo('.layer-front', { scale: 1.15 }, { scale: 1, duration: 1.9, ease: ease.settle }, 1.5)
      .fromTo('.layer-mid', { scale: 1.08 }, { scale: 1, duration: 1.9, ease: ease.settle }, 1.5)
      .fromTo('.layer-back', { scale: 1.04 }, { scale: 1, duration: 1.9, ease: ease.settle }, 1.5)
      .call(petals, undefined, 2.6);

    // Scene 3 · names
    const [n1, n2] = $$('.n-name');
    const [w1, w2] = $$('.n-wrap');
    const write1 = writeOn(gsap, n1, w1, lang);
    const write2 = writeOn(gsap, n2, w2, lang);
    const t1 = 3.3;
    const t2 = t1 + write1.duration() - 0.15;
    const t3 = t2 + write2.duration();
    const W = () => $('.op-stage').clientWidth;
    const rtl = lang === 'ar';
    // scroll-out triggers are built with the unlock's refresh, not at the end, where the work cost a 350 ms frame at 4×
    tl.call(() => (unlock(), scrollOut()), undefined, 2.9)
      .fromTo('.n-label', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: ease.settle }, 3.0)
      .add(write1, t1)
      .fromTo('.n-amp .fl-draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: ease.ink }, t2 - 0.3)
      .fromTo('.n-join', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: ease.settle }, t2 - 0.15)
      .fromTo('.n-amp .fl-dots', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, t2 + 0.45)
      .add(write2, t2)
      .fromTo('.n-plaque', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: ease.settle }, t2 + 0.5)
      .fromTo('.n-filigree .fl-draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: ease.ink }, t3 - 0.35)
      .fromTo('.n-filigree .fl-dots', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, t3 + 0.1)
      // the payoff: one shimmer across both names, petals from the strands, the light lifts
      .fromTo('.n-name', { backgroundPosition: '100% 0, 0 0' }, { backgroundPosition: '0% 0, 0 0', duration: 0.9, stagger: 0.12, ease: 'power2.inOut' }, t3 + 0.05)
      .call(burst, undefined, t3 + 0.1)
      .to('.sun', { opacity: 1, scale: 1.06, duration: 1.4, ease: 'power2.out' }, t3)
      .to('.light-lift', { opacity: 1, duration: 1.4, ease: 'power2.out' }, t3)
      .fromTo('.scroll-cue', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: ease.settle }, t3 + 0.5)
      .call(() => $('.scroll-cue').classList.add('on'), undefined, t3 + 1.1)
      .call(finish, undefined, t3 + 1.1)
      // one pair of parakeets crosses the sky, once
      .call(() => $('.doves').classList.add('flying'), undefined, t3 + 0.9)
      .fromTo('.doves', { x: () => (rtl ? W() + 70 : -70), autoAlpha: 1 }, { x: () => (rtl ? -70 : W() + 70), duration: 7, ease: 'none' }, t3 + 0.9)
      .fromTo('.doves', { y: 0 }, { keyframes: { y: [0, -26, -8, -34] }, duration: 7, ease: 'none' }, t3 + 0.9)
      .set('.doves', { autoAlpha: 0 }, t3 + 7.9)
      .call(() => $('.doves').classList.remove('flying'), undefined, t3 + 7.9);
    return tl;
  };

  /** Reduced motion: the gate fades, everything else is simply there. */
  const buildReduced = () =>
    gsap
      .timeline({ paused: true })
      .to('.gate', { autoAlpha: 0, duration: 0.4, ease: 'power1.out' }, 0)
      .set('.gate', { display: 'none' }, 0.4)
      .set('.n-name', { maskImage: 'none', webkitMaskImage: 'none' }, 0)
      .set('.fl-draw', { strokeDashoffset: 0 }, 0)
      .fromTo(['.n-label', '.n-join', '.fl-dots', '.n-plaque', '.scroll-cue'], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power1.out' }, 0.2)
      .call(finish, undefined, 0.4);

  /* ----- entry points ----- */

  /**
   * Built ahead of the tap (measuring the names and creating ~60 tweens cost a 133 ms frame at 4× CPU when done
   * on tap). Rebuilt if the language changes while the gate is still closed.
   */
  const prepare = contextSafe(() => {
    master.current?.revert();
    master.current = prefersReducedMotion() ? buildReduced() : buildFull();
  });

  const open = contextSafe(() => {
    if (phase.current !== 'closed') return;
    phase.current = 'opening';
    requestTilt(); // iOS asks for motion access only inside this tap
    window.__kft?.unlock(music);
    fadeInMusic(0.6);
    if (!master.current) prepare();
    master.current!.play();
  });

  const skip = contextSafe(() => {
    if (phase.current === 'open') return;
    requestTilt();
    window.__kft?.unlock(music);
    if (phase.current === 'closed') fadeInMusic(0);
    phase.current = 'opening';
    if (!master.current) prepare();
    master.current!.progress(1, true);
    finish();
  });

  const markReady = contextSafe(() => {
    const k = (window.__kft ??= { tapped: 0, skip: 0, ready: 0, unlock: () => {} });
    if (k.ready) return;
    k.ready = 1;
    const seal = $('[data-gate-seal]');
    if (seal.dataset.state !== 'queued') seal.dataset.state = 'ready';
    // The preloader stays at least 900 ms from navigation start so it never flashes.
    window.setTimeout(() => $('.preloader').setAttribute('data-done', ''), Math.max(0, 900 - performance.now()));
    if (k.skip) skip();
    else if (k.tapped) open();
  });

  // Interactive once hydrated and the fonts the names need are in (capped, so a slow font never blocks the gate).
  useEffect(() => {
    let alive = true;
    const cap = new Promise((r) => setTimeout(r, 1500));
    requestAnimationFrame(() => {
      Promise.race([document.fonts.ready, cap]).then(() => {
        if (!alive || phase.current !== 'closed') return;
        prepare();
        markReady();
      });
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    root.current!.classList.toggle('low', getTier() === 'low');
    return () => {
      done.current.petals?.stop();
      done.current.stopTilt?.();
    };
  }, []);

  return (
    <div ref={root} className="op">
      {/* Scenes 2–3 · in the page flow */}
      <div className="op-stage">
        {/* No sky image: the glow and rays are drawn here in --glow, so they shift with the light arc. */}
        <div className="layer layer-sky" aria-hidden>
          <div className="sun" />
          <A.Rays className="rays" />
          <div className="light-lift" />
          {dust.map((d, i) => (
            <i key={i} className="dust" style={d} />
          ))}
        </div>
        <div className="layer layer-back">
          <div className="tilt tilt-back">
            <div className="arches-band">
              <Slot id="stage.arches" className="fill-img" eager>
                <A.Arches />
              </Slot>
            </div>
          </div>
        </div>
        <div className="layer layer-mid">
          <div className="tilt tilt-mid">
            <div className="mandap-box">
              <Slot id="stage.mandap" className="fill-img" eager>
                <A.Mandap />
              </Slot>
              {/* drawn over the art (generated or not), so they can flicker */}
              <div className="md-diyas" aria-hidden>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <A.Diya key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="doves" aria-hidden>
          <N.Dove className="dove" />
          <N.Dove className="dove dove-2" />
        </div>
        <canvas className="layer petals" aria-hidden />
        <div className="n-block">
          <div className="jw" style={N.jharokhaVars}>
            <N.JharokhaTop className="jw-top" />
            <div className="jw-mid">
              <span className="jw-pil" aria-hidden />
              <div className="jw-open">
                <p className="n-label t-label">{s('gettingMarried')}</p>
                <h1 className="n-names" tabIndex={-1}>
                  <span className="n-wrap t-names">
                    <span className="n-name">{t(partner1.name)}</span>
                    <span className="n-nib" aria-hidden />
                  </span>
                  <span className="n-amp">
                    <N.AmpFlourish className="n-flourish" />
                    <span className="n-join t-display">{s('nameJoin')}</span>
                  </span>
                  <span className="n-wrap t-names">
                    <span className="n-name">{t(partner2.name)}</span>
                    <span className="n-nib" aria-hidden />
                  </span>
                </h1>
                <N.Filigree className="n-filigree" />
              </div>
              <span className="jw-pil jw-pil-r" aria-hidden />
            </div>
            <N.JharokhaSill className="jw-sill" />
            <div style={A.strandVars} aria-hidden>
              {winStrands.map(([side, x, len], i) => (
                <span key={i} className={`jw-strand jw-strand-${side}`} style={{ '--sx': `${x}cqw`, '--len': `${len}%`, '--d': `${-i * 0.9}s` } as CSSProperties} />
              ))}
            </div>
          </div>
          <div className="n-plaque t-body">
            <p>{t(partner1.parents)}</p>
            <p>{t(partner2.parents)}</p>
          </div>
          {/* In the flow under the parents, so it always has its own space above the mandap and flowers. */}
          <p className="scroll-cue t-label" aria-hidden>
            <span>
              {s('scroll')}
              <svg viewBox="0 0 12 8">
                <path d="M1 1l5 5 5-5" />
              </svg>
            </span>
          </p>
        </div>
        <div className="layer layer-front">
          <div className="tilt tilt-front">
            {/* One bloom cluster, mirrored for the right corner */}
            {(['l', 'r'] as const).map((side) => (
              <div key={side} className={`bloom bloom-${side}`}>
                <Slot id="stage.blooms" className="fill-img" eager>
                  <A.Blooms />
                </Slot>
              </div>
            ))}
          </div>
        </div>
        <div className="strands" style={A.strandVars} aria-hidden>
          <div className="toran" />
          {strandIdx.map((i) => (
            <span key={i} className="strand" style={{ left: `${((i + 0.5) / A.STRAND_COUNT) * 100}%`, height: `${A.strandLen(i)}%` }} />
          ))}
        </div>
      </div>

      {/* Scene 1 · the gate, fixed over everything until it opens. The box is the 400×860 scene, fitted to the
          screen height; beyond its sides the .gate background continues the sky and wall. */}
      <div className="gate" style={A.gateVars}>
        <button type="button" className="gate-ui gate-skip" data-gate-skip onClick={skip}>
          {s('skipIntro')}
        </button>
        <div className="gate-box">
          <div className="gate-portal">
            <div className="gate-bloom" />
            {(['l', 'r'] as const).map((side) => (
              <div key={side} className={`door door-${side}`}>
                <Slot id={`gate.door-${side === 'l' ? 'left' : 'right'}`} className="door-img" eager>
                  <A.DoorArt />
                </Slot>
                <span className="door-ring" />
                <span className="door-shade" />
              </div>
            ))}
            <div className="gate-seam">
              {motes.map((m, i) => (
                <i key={i} className="mote" style={m} />
              ))}
            </div>
          </div>
          <A.GateScene className="gate-scene" />
          <div className="gate-spill" />
          <A.Thread className="thread" />
          <button type="button" className="seal-btn" data-gate-seal data-state="loading" data-music={music} onClick={open} aria-label={s('tapToOpen')}>
            <span className="seal-glow" />
            {(['l', 'r'] as const).map((side) => (
              <span key={side} className={`seal-half ${side}`}>
                <Slot id="gate.seal" eager>
                  <A.SealWax />
                </Slot>
                <A.SealMono initials={initials} />
              </span>
            ))}
            <span className="seal-shimmer" />
          </button>
          <p className="gate-ui gate-label t-label" aria-hidden>
            {s('tapToOpen')}
          </p>
        </div>
      </div>

      {/* Scene 0 · preloader. Pure CSS until React arrives; fades by itself at 2.5 s if JS is slow. */}
      <div className="preloader" aria-hidden>
        <A.Monogram initials={initials} />
      </div>
    </div>
  );
}
