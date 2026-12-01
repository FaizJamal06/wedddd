'use client';
/**
 * Scene 12 · RSVP (STORYBOARD.md). The form is an ornamented ivory card with jaali corners; fields are letterpress
 * lines and chips, never default boxes. On a valid submit, while the reply is in flight: the form crossfades into a
 * compact letter, the letter folds in thirds and slides into the shagun envelope, the flap closes and the wax seal
 * stamps. Only after the adapter confirms (lib/rsvp.ts) does the envelope fly off and "Received with love" appear.
 * On failure the envelope unfolds back to the form, values kept, with an error. Reduced motion: a crossfade only.
 */
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { wedding } from '@/content/wedding';
import type { UiKey } from '@/content/types';
import { gsap, prefersReducedMotion, ScrollTrigger } from '@/lib/motion';
import { sendRsvp, type RsvpData } from '@/lib/rsvp';
import { SealWax } from '../art/opening';
import { Envelope, JaaliCorner } from '../art/keepsakes';
import { useLang } from '../lang';
import type { SceneProps } from './props';
import './closing.css';

const { initials } = wedding.couple;
const { deadline, maxParty, diets: DIETS } = wedding.rsvp;
type Field = 'name' | 'reply' | 'events';

function Corners() {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((c) => (
        <JaaliCorner key={c} className={`rs-jc rs-jc-${c}`} />
      ))}
    </>
  );
}

export default function Rsvp({ events, toName }: SceneProps) {
  const { t, s, date, lang } = useLang();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [name, setName] = useState(toName ?? '');
  const [reply, setReply] = useState<'yes' | 'no' | ''>('');
  const [chosen, setChosen] = useState(() => events.map((e) => e.key));
  const [party, setParty] = useState(1);
  const [diets, setDiets] = useState<number[]>([]);
  const [dietNote, setDietNote] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Field, UiKey>>>({});
  const [phase, setPhase] = useState<'form' | 'sending' | 'done'>('form');
  const [failed, setFailed] = useState(false);
  const sent = useRef<RsvpData | null>(null);
  const busy = useRef(false); // one flight at a time (and Strict Mode's double effect never sends twice)

  useEffect(() => {
    if (toName) setName((n) => n || toName); // ?to= arrives after hydration
  }, [toName]);

  const clear = (...fs: Field[]) => setErrors((e) => (fs.some((f) => e[f]) ? Object.fromEntries(Object.entries(e).filter(([k]) => !fs.includes(k as Field))) : e));
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const err = (f: Field) => errors[f] && <p id={`${id}${f}-e`} className="rs-err">{s(errors[f]!)}</p>;
  const described = (f: Field) => (errors[f] ? { 'aria-invalid': true, 'aria-describedby': `${id}${f}-e` } : {});

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Partial<Record<Field, UiKey>> = {};
    if (!name.trim()) e.name = 'errName';
    if (!reply) e.reply = 'errReply';
    else if (reply === 'yes' && !chosen.length) e.events = 'errEvents';
    setErrors(e);
    setFailed(false);
    const first = (['name', 'reply', 'events'] as Field[]).find((f) => e[f]);
    if (first) return void root.current!.querySelector<HTMLElement>(`[data-field="${first}"] input`)?.focus();
    const yes = reply === 'yes';
    sent.current = {
      name: name.trim(),
      attending: yes,
      events: yes ? events.filter((x) => chosen.includes(x.key)).map((x) => x.key) : [],
      party: yes ? party : 0,
      diets: yes ? diets.map((i) => DIETS[i].en) : [],
      dietNote: yes ? dietNote.trim() : '',
      note: note.trim(),
      lang,
      invitedAs: toName ?? '',
      at: new Date().toISOString(),
    };
    setPhase('sending');
  };

  // The fold runs alongside the request; the envelope flies only after both the fold and a confirmed send.
  useLayoutEffect(() => {
    if (phase !== 'sending' || busy.current) return;
    busy.current = true;
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const request = sendRsvp(sent.current!).then(
      () => true,
      () => false,
    );
    const fail = () => {
      busy.current = false;
      setPhase('form');
      setFailed(true);
    };

    if (prefersReducedMotion()) {
      request.then((ok) => (ok ? setPhase('done') : fail()));
      return;
    }

    const letter = q('.rs-letter')[0];
    const body = q('.env-body')[0];
    const flap = q('.env-flap');
    const lr = letter.getBoundingClientRect();
    const br = body.getBoundingClientRect();
    const drop = br.top + br.height * 0.6 - (lr.top + lr.height / 2); // the folded middle third, into the pocket

    const fold = gsap
      .timeline({ defaults: { ease: 'power3.inOut' } })
      .set(flap, { rotateX: 180, zIndex: 0, transformPerspective: 900 }, 0)
      .to(q('.rs-form'), { autoAlpha: 0, duration: 0.3, ease: 'power1.out' }, 0)
      .fromTo(q('.rs-stage'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, 0)
      .fromTo(body, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' }, 0.3)
      .fromTo(q('.rs-fold-b'), { rotateX: 0, z: 0.5 }, { rotateX: 180, duration: 0.35 }, 0.3)
      .fromTo(q('.rs-fold-t'), { rotateX: 0, z: 1 }, { rotateX: -180, duration: 0.35 }, 0.65)
      .to(letter, { y: drop, scale: 0.94, duration: 0.4, ease: 'power2.in' }, 1)
      .to(flap, { rotateX: 0, duration: 0.3, ease: 'power2.in' }, 1.4)
      .set(flap, { zIndex: 3 }, 1.52) // past 90°: the closing flap comes over the pocket
      .fromTo(q('.env-seal'), { scale: 1.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: 'power4.in' }, 1.62)
      .fromTo(q('.rs-env'), { x: 0 }, { x: 2, duration: 0.05, repeat: 3, yoyo: true, ease: 'none' }, 1.87);

    // no cleanup/abort: the flight finishes even across Strict Mode's re-run (busy stops a second one)
    Promise.all([request, fold.then()]).then(([ok]) => {
      if (!ok) {
        fold.eventCallback('onReverseComplete', fail);
        fold.timeScale(1.6).reverse();
        return;
      }
      const away = el.closest('[dir="rtl"]') ? -1 : 1;
      gsap.to(q('.rs-env'), { x: innerWidth * 1.2 * away, y: -innerHeight * 0.4, rotate: 12 * away, duration: 0.9, ease: 'power2.in', onComplete: () => setPhase('done') });
    });
  }, [phase]);

  // After the reply lands (or bounces), move focus to what changed, and re-measure the page below.
  useEffect(() => {
    if (phase === 'done') root.current!.querySelector<HTMLElement>('.rs-thanks')?.focus();
    if (phase === 'form' && failed) root.current!.querySelector<HTMLElement>('.rs-failed')?.focus();
    if (phase !== 'sending') ScrollTrigger.refresh();
  }, [phase, failed]);

  const reply1 = sent.current;
  const letterBody = reply1 && (
    <div className="rs-lbody">
      <p className="rs-l-name">{reply1.name}</p>
      <p className="rs-l-reply">{s(reply1.attending ? 'accept' : 'decline')}</p>
      <p className="rs-l-events">
        {reply1.attending ? events.filter((e) => reply1.events.includes(e.key)).map((e) => t(e.name)).join(' · ') + ` · ×${reply1.party}` : ''}
      </p>
    </div>
  );

  return (
    <div ref={root} className="rs">
      <h2 className="sh t-display">{s('rsvpTitle')}</h2>
      {phase === 'done' ? (
        <div className="rs-thanks paper" tabIndex={-1}>
          <Corners />
          <div className="rs-thanks-seal" aria-hidden>
            <SealWax />
          </div>
          <p className="rs-thanks-line">{s('received', { name: sent.current!.name })}</p>
        </div>
      ) : (
        <div className="rs-cell">
          <form className="rs-form paper" noValidate onSubmit={submit} inert={phase !== 'form' || undefined}>
            <Corners />
            <p className="rs-by t-label" suppressHydrationWarning>
              {s('rsvpBy', { date: date(deadline, { day: 'numeric', month: 'long' }) })}
            </p>

            <div className="rs-field" data-field="name">
              <label htmlFor={`${id}name`} className="t-label">
                {s('yourName')}
              </label>
              <input id={`${id}name`} className="rs-line" value={name} onChange={(e) => (setName(e.target.value), clear('name'))} autoComplete="name" maxLength={80} {...described('name')} />
              {err('name')}
            </div>

            <fieldset className="rs-field" data-field="reply" {...(errors.reply ? { 'aria-describedby': `${id}reply-e` } : {})}>
              <legend className="t-label">{s('yourReply')}</legend>
              <div className="rs-choice">
                {(['yes', 'no'] as const).map((v) => (
                  <label key={v} className="rs-opt">
                    <input type="radio" name={`${id}reply`} value={v} checked={reply === v} onChange={() => (setReply(v), clear('reply', 'events'))} />
                    <span>{s(v === 'yes' ? 'accept' : 'decline')}</span>
                  </label>
                ))}
              </div>
              {err('reply')}
            </fieldset>

            {reply === 'yes' && (
              <>
                <fieldset className="rs-field" data-field="events" {...(errors.events ? { 'aria-describedby': `${id}events-e` } : {})}>
                  <legend className="t-label">{s('whichEvents')}</legend>
                  <div className="rs-chips">
                    {events.map((e) => (
                      <label key={e.key} className="rs-chip">
                        <input type="checkbox" checked={chosen.includes(e.key)} onChange={() => (setChosen(toggle(chosen, e.key)), clear('events'))} />
                        <span>{t(e.name)}</span>
                      </label>
                    ))}
                  </div>
                  {err('events')}
                </fieldset>

                <div className="rs-field">
                  <label htmlFor={`${id}party`} className="t-label">
                    {s('party')}
                  </label>
                  <div className="rs-count">
                    <button type="button" aria-label={s('fewer')} disabled={party <= 1} onClick={() => setParty(party - 1)}>
                      −
                    </button>
                    <input
                      id={`${id}party`}
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={maxParty}
                      value={party}
                      onChange={(e) => setParty(Math.min(maxParty, Math.max(1, Math.round(+e.target.value) || 1)))}
                    />
                    <button type="button" aria-label={s('more')} disabled={party >= maxParty} onClick={() => setParty(party + 1)}>
                      +
                    </button>
                  </div>
                </div>

                <fieldset className="rs-field">
                  <legend className="t-label">{s('dietary')}</legend>
                  <div className="rs-chips">
                    {DIETS.map((d, i) => (
                      <label key={i} className="rs-chip">
                        <input type="checkbox" checked={diets.includes(i)} onChange={() => setDiets(toggle(diets, i))} />
                        <span>{t(d)}</span>
                      </label>
                    ))}
                  </div>
                  <label htmlFor={`${id}diet`} className="rs-sub">
                    {s('dietOther')}
                  </label>
                  <input id={`${id}diet`} className="rs-line" value={dietNote} onChange={(e) => setDietNote(e.target.value)} maxLength={200} />
                </fieldset>
              </>
            )}

            <div className="rs-field">
              <label htmlFor={`${id}note`} className="t-label">
                {s('note')}
              </label>
              <textarea id={`${id}note`} className="rs-lines" rows={3} value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} />
            </div>

            {failed && (
              <p className="rs-err rs-failed" role="alert" tabIndex={-1}>
                {s('sendFailed')}
              </p>
            )}
            <button type="submit" className="rs-send">
              {s('send')}
            </button>
          </form>

          {phase === 'sending' && (
            <div className="rs-stage" aria-hidden>
              <Envelope initials={initials} className="rs-env">
                <div className="rs-letter">
                  <div className="rs-third rs-fold-t">
                    <div className="rs-face">{letterBody}</div>
                    <div className="rs-back" />
                  </div>
                  <div className="rs-third rs-mid">
                    <div className="rs-face">{letterBody}</div>
                  </div>
                  <div className="rs-third rs-fold-b">
                    <div className="rs-face">{letterBody}</div>
                    <div className="rs-back" />
                  </div>
                </div>
              </Envelope>
            </div>
          )}
          <p className="sr-only" aria-live="polite">
            {phase === 'sending' ? s('sending') : ''}
          </p>
        </div>
      )}
    </div>
  );
}
