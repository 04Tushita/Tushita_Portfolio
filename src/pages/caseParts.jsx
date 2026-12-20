import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Arrow, Clip, useLightbox } from '../components/ui';
import { asset } from '../lib/asset';
import { sketchStages } from '../data/merlinSketches';
import { journey, FEEL_COLOR } from '../data/merlinJourney';
import { libraryMap } from '../data/libraryMap';

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* Runs once when the element first comes into view. */
function useSeen(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return seen;
}

/* ───────────────────────── Hero ─────────────────────────
   A full-width band in the project's colour. The title rises in word by word, and the cover
   lies tilted back like a screen on a table; as you scroll it stands up to face you while the
   band fades into the page. */
export function CaseHero({ p, cover }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const set = () => {
      const r = el.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, -r.top / (r.height * 0.75)));
      el.style.setProperty('--p', k.toFixed(3));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(set); };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    };
    set();
    window.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointermove', onMove);
    return () => { window.removeEventListener('scroll', onScroll); el.removeEventListener('pointermove', onMove); };
  }, []);
  const words = (p.caseTitle || p.title).split(' ');
  return (
    <header className={`ch ${p.heroKiosks ? 'ch-corridor' : ''}`} id="top" ref={ref}>
      <div className="ch-bg" aria-hidden="true"><span className="ch-glow" /><span className="ch-grid" /></div>
      <div className="wrap ch-head">
        <p className="ch-kicker"><span>{p.type}</span><i /><span>{p.year}</span></p>
        <h1 className="ch-title">
          {words.map((w, i) => <span key={i} className="w" style={{ '--i': i }}><span>{w}</span></span>)}
        </h1>
        <p className="ch-sub">{p.subtitle || p.hook}</p>
        <div className="ch-tags">
          {(p.tags || [p.type]).map((t) => <span key={t}>{t}</span>)}
          {p.comingSoon && <span>Write-up in progress</span>}
        </div>
      </div>
      <div className="ch-stage">
        {p.heroProjection && <video className="ch-proj" aria-hidden="true" src={asset(p.heroProjection)} poster={asset(p.heroProjection.replace(/\.mp4$/, '-poster.jpg'))} autoPlay muted loop playsInline />}
        {p.heroKiosks ? (
          <div className="ch-hall" aria-hidden="true">
            {p.heroKiosks.map((src, k) => (
              <div key={src} className={`ch-panel k${k}`}><img src={asset(src)} alt="" /></div>
            ))}
            <span className="ch-floor" />
          </div>
        ) : (
          <div className="ch-screen">{cover}</div>
        )}
      </div>
    </header>
  );
}

/* ───────────────────────── Sketch studio (Merlin) ─────────────────────────
   Every sketch cut out of the boards and laid on a desk. Hover to pick one up, click to look closer.
   Long sequences become a flip-book you can scrub through. */
function PaperCard({ sk, k, onOpen, caption }) {
  return (
    <figure className="sk-card" style={{ '--r': `${((k % 3) - 1) * 1.3}deg`, '--d': `${k * 60}ms` }}>
      <button type="button" className="sk-paper" onClick={onOpen} aria-label={`Look closer: ${sk.caption}`}>
        <img src={asset(sk.thumb)} alt="" loading="lazy" />
        <span className="sk-tape" aria-hidden="true" />
        <span className="sk-look" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.6" /><path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          Look closer
        </span>
      </button>
      {caption && <figcaption>{sk.caption}</figcaption>}
    </figure>
  );
}

function FlipBook({ items, onOpen }) {
  const [i, setI] = useState(0);
  const rail = useRef(null);
  useEffect(() => {
    const el = rail.current?.children[i];
    if (el) rail.current.scrollTo({ left: el.offsetLeft - rail.current.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [i]);
  return (
    <div className="flip">
      <button type="button" className="flip-stage" onClick={() => onOpen(i)} aria-label={`Look closer: ${items[i].caption}`}>
        {items.map((it, k) => (
          <img key={it.id} src={asset(k === i ? it.src : it.thumb)} alt="" className={k === i ? 'on' : k < i ? 'past' : ''} loading="lazy" />
        ))}
        <span className="flip-n">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
        <span className="sk-look" aria-hidden="true">Look closer</span>
      </button>
      <div className="flip-ctl">
        <button className="flip-step" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} aria-label="Previous frame"><Arrow dir="left" size={14} /></button>
        <input type="range" min="0" max={items.length - 1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-label="Flip through the frames" style={{ '--f': `${(i / (items.length - 1)) * 100}%` }} />
        <button className="flip-step" onClick={() => setI((v) => Math.min(items.length - 1, v + 1))} disabled={i === items.length - 1} aria-label="Next frame"><Arrow size={14} /></button>
      </div>
      <div className="flip-rail" ref={rail}>
        {items.map((it, k) => (
          <button key={it.id} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Frame ${k + 1}`}>
            <img src={asset(it.thumb)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function SketchStudio() {
  const open = useLightbox();
  const [st, setSt] = useState(0);
  const [set, setSet] = useState(0);
  const stage = sketchStages[st];
  const cur = stage.sets[Math.min(set, stage.sets.length - 1)];
  const flat = cur.concepts.flatMap((c) => c.sketches.map((sk) => ({ ...sk, concept: c.name })));
  const show = (id) => {
    const idx = flat.findIndex((x) => x.id === id);
    open({ list: flat.map((x) => ({ src: asset(x.src), title: x.concept, caption: x.caption })), index: idx });
  };
  const count = (s) => s.sets.reduce((n, x) => n + x.concepts.reduce((m, c) => m + c.sketches.length, 0), 0);
  return (
    <div className="sk">
      <div className="sk-tabs" role="tablist" aria-label="Sketch rounds">
        {sketchStages.map((s, k) => (
          <button key={s.id} role="tab" aria-selected={k === st} className={k === st ? 'on' : ''} onClick={() => { setSt(k); setSet(0); }}>
            <span className="sk-tab-n">Round {k + 1}</span>
            <b>{s.label}</b>
            <i>{count(s)} sketches</i>
          </button>
        ))}
      </div>
      {stage.sets.length > 1 && (
        <div className="sk-sets" role="tablist" aria-label="Sketch boards">
          {stage.sets.map((x, k) => (
            <button key={x.id} role="tab" aria-selected={k === set} className={k === set ? 'on' : ''} onClick={() => setSet(k)}>
              Board {String.fromCharCode(65 + k)} <span>· {x.label}</span>
            </button>
          ))}
        </div>
      )}
      <div className="sk-desk" key={`${st}-${set}`}>
        {cur.concepts.map((c) => (
          <section key={c.name} className={`sk-row ${c.flip ? 'is-flip' : ''}`}>
            <div className="sk-note">
              <h4>{c.name}</h4>
              {c.pain && (
                <p className="sk-pain">{!c.pain.startsWith('Pain Point') && <b>Pain Point</b>}{c.pain}</p>
              )}
              {c.pain2 && <p className="sk-pain"><b>Pain Point</b>{c.pain2}</p>}
              {c.idea && <p className="sk-idea">{c.idea}</p>}
              {c.flip && <p className="sk-hint">Drag the slider to flip through {c.sketches.length} frames.</p>}
            </div>
            {c.flip ? (
              <FlipBook items={c.sketches} onOpen={(k) => show(c.sketches[k].id)} />
            ) : (
              <div className={`sk-cards n${c.sketches.length}`}>
                {c.sketches.map((sk, k) => <PaperCard key={sk.id} sk={sk} k={k} caption={cur.id === 'a'} onOpen={() => show(sk.id)} />)}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Journey explorer (Merlin) ─────────────────────────
   The whole map sits in a window like a camera. Pick a moment of Aisha's day on the mood line,
   then a layer of the map, and the camera flies there and puts a spotlight on it. */
export function JourneyExplorer({ caption }) {
  const open = useLightbox();
  const frame = useRef(null);
  const wrap = useRef(null);
  const seen = useSeen(wrap, 0.25);
  const [size, setSize] = useState({ w: 1000, h: 560 });
  const [sc, setSc] = useState(-1);
  const [row, setRow] = useState(0);
  const A = 6000 / 3611;
  const S = journey.scenarios;
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(frame.current);
    return () => ro.disconnect();
  }, []);
  const { w: W, h: H } = size;
  let box = [0, 0, 1, 1];
  if (sc >= 0) {
    const r = journey.rows[row];
    const x0 = journey.colX + sc * journey.colW;
    box = [x0, r.y0, x0 + journey.colW, r.y1];
  }
  // The map is laid out large and scaled down, so text stays sharp when the camera moves in.
  const B = 3000;
  const bw = (box[2] - box[0]) * B, bh = (box[3] - box[1]) * (B / A);
  const pad = sc < 0 ? 1 : 1.14;
  const k = Math.min(W / (bw * pad), H / (bh * pad));
  const cx = ((box[0] + box[2]) / 2) * B, cy = ((box[1] + box[3]) / 2) * (B / A);
  const tx = W / 2 - k * cx, ty = H / 2 - k * cy;
  const spot = { left: tx + k * box[0] * B, top: ty + k * box[1] * (B / A), width: k * bw, height: k * bh };
  const cur = sc >= 0 ? S[sc] : null;
  const go = (d) => { setSc((v) => (v < 0 ? (d > 0 ? 0 : S.length - 1) : Math.max(0, Math.min(S.length - 1, v + d)))); };
  // mood line geometry
  const LW = 900, LH = 120;
  const pts = S.map((s, i) => [40 + (i * (LW - 80)) / (S.length - 1), 18 + (1 - s.mood) * (LH - 40)]);
  const path = pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${d} C${mx},${py} ${mx},${y} ${x},${y}`;
  }, '');
  return (
    <figure className={`jx ${seen ? 'seen' : ''}`} ref={wrap} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
      <div className="jx-mood">
        <div className="jx-mood-k"><b>How Aisha feels across her day</b><span>Tap a moment to fly there</span></div>
        <svg viewBox={`0 0 ${LW} ${LH}`} className="jx-line" role="group" aria-label="Aisha's mood across nine scenarios">
          <defs>
            <linearGradient id="jxg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--tone-glow)" stopOpacity="0.35" /><stop offset="1" stopColor="var(--tone-glow)" stopOpacity="0" /></linearGradient>
          </defs>
          <line x1="20" x2={LW - 20} y1={LH - 22} y2={LH - 22} className="jx-base" />
          <path d={`${path} L${pts[pts.length - 1][0]},${LH - 22} L${pts[0][0]},${LH - 22} Z`} fill="url(#jxg)" className="jx-area" />
          <path d={path} className="jx-path" pathLength="1" />
          {pts.map(([x, y], i) => (
            <g key={i} className={`jx-dot ${i === sc ? 'on' : ''}`} style={{ '--d': `${0.4 + i * 0.12}s` }} onClick={() => { setSc(i); setRow(3); }} tabIndex="0" role="button"
              aria-label={`Scenario ${S[i].n}: ${S[i].title}, ${S[i].feel.map((f) => f[0]).join(' and ')}`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSc(i); setRow(3); } }}>
              <circle cx={x} cy={y} r="16" className="hit" />
              <circle cx={x} cy={y} r={i === sc ? 8 : 5.5} fill={FEEL_COLOR[S[i].feel[0][0]]} />
              <text x={x} y={LH - 4} textAnchor="middle">{S[i].n}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="jx-body">
        <div className="jx-frame" ref={frame} tabIndex="0" aria-label="Journey map viewer. Use the left and right arrow keys to move between scenarios.">
          <div className="jx-canvas" style={{ width: B, height: B / A, transform: `translate(${tx}px, ${ty}px) scale(${k})` }}>
            <img src={asset(journey.thumb)} alt="" className="lo" />
            <img src={asset(journey.src)} alt={caption || 'User journey map'} className="hi" loading="lazy" />
          </div>
          <span className={`jx-spot ${sc >= 0 ? 'on' : ''}`} style={spot} aria-hidden="true" />
          {sc < 0 && (
            <div className="jx-cols" aria-hidden="true" style={{ left: tx + k * journey.colX * B, top: ty + k * journey.head.y0 * (B / A), width: k * journey.colW * B * 9, height: k * (0.965 - journey.head.y0) * (B / A) }}>
              {S.map((s, i) => <button key={s.n} tabIndex="-1" onClick={() => { setSc(i); setRow(0); }}><span>{s.n}</span></button>)}
            </div>
          )}
          <div className="jx-hud">
            <button onClick={() => setSc(-1)} className={sc < 0 ? 'on' : ''}>Whole map</button>
            <button onClick={() => open({ src: asset(journey.src), title: caption || 'User journey map', caption: 'The original journey map. Zoom in to read every cell.' })}>
              Open the original <Arrow dir="up-right" size={12} />
            </button>
          </div>
        </div>

        <aside className="jx-side" aria-live="polite">
          {cur ? (
            <div key={sc} className="jx-card">
              <span className="jx-n">Scenario {cur.n} <i>of 09</i></span>
              <h4>{cur.title}</h4>
              <ul className="jx-feel">
                {cur.feel.map(([f, t]) => <li key={f + t}><b style={{ '--c': FEEL_COLOR[f] }}>{f}</b><span>{t}</span></li>)}
              </ul>
              {cur.risk.length > 0 && <p className="jx-risk"><b>Risk</b>{cur.risk.join(' · ')}</p>}
            </div>
          ) : (
            <div className="jx-card intro">
              <span className="jx-n">Nine scenarios · one working day</span>
              <h4>Follow Aisha through the map</h4>
              <p>Choose a moment on the line above, or click a column of the map. Then pick a layer below to read it up close.</p>
            </div>
          )}
          <div className="jx-rows" role="tablist" aria-label="Layers of the map">
            {journey.rows.map((r, i) => (
              <button key={r.id} role="tab" aria-selected={sc >= 0 && i === row} className={sc >= 0 && i === row ? 'on' : ''} onClick={() => { setRow(i); if (sc < 0) setSc(0); }}>
                <span>{String(i + 1).padStart(2, '0')}</span>{r.label}
              </button>
            ))}
          </div>
          <div className="jx-nav">
            <button className="round-btn" onClick={() => go(-1)} disabled={sc === 0} aria-label="Previous scenario"><Arrow dir="left" /></button>
            <span>{sc < 0 ? 'Start' : `${cur.n} / 09`}</span>
            <button className="round-btn" onClick={() => go(1)} disabled={sc === S.length - 1} aria-label="Next scenario"><Arrow /></button>
          </div>
        </aside>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* ───────────────────────── Museum display (Silent Wings) ─────────────────────────
   The prototype on a tall touch display, the way a visitor meets it in the corridor.
   Tap the screen's own buttons, touch the dots, drag the sliders, or watch the recording. */
const K = (n) => `work/silent-wings/kiosk/${n}.webp`;
const STORIES = ['Milkweed Dependency – A Life Built on One Plant', 'Migration — The Journey of Fragile Wings', 'Wing Heat Regulation — Warming Up to Fly'];
const SLIDERS = [['p', 'Predation Damage', 66.6], ['e', 'Environmental Fading', 75.5], ['m', 'Moisture Damage', 84.2], ['c', 'Chemical Damage', 92.9]];
const DOTS = [[25.8, 51.3], [51.8, 58.9], [72.1, 43]];
const LEVEL = ['Healthy', 'Damaged', 'Severe'];

export function Kiosk({ video }) {
  const [mode, setMode] = useState('home');
  const [zoom, setZoom] = useState(false);
  const [story, setStory] = useState(0);
  const [sl, setSl] = useState({ k: null, v: 0 });
  const [hint, setHint] = useState(true);
  const src = mode === 'home' ? K(zoom ? 'home-2' : 'home-1')
    : mode === 'stories' ? K(`story-${story}`)
      : mode === 'sliders' ? K(sl.k && sl.v ? `slide-${sl.k}${sl.v}` : 'slide-0') : null;
  const all = useMemo(() => ['home-1', 'home-2', 'story-0', 'story-1', 'story-2', 'story-3', 'slide-0', 'slide-p1', 'slide-p2', 'slide-e1', 'slide-e2', 'slide-m1', 'slide-m2', 'slide-c1', 'slide-c2'], []);
  const to = (m) => { setMode(m); setHint(false); setStory(0); setSl({ k: null, v: 0 }); setZoom(false); };
  const say = {
    home: ['Home', 'The display wakes up beside the specimen. Tap the butterfly to look closer, or tap a button on the screen.'],
    stories: ['Stories of Fragility', 'Touch the dots on the butterfly to open each story.'],
    sliders: ['Magic Sliders', 'Drag a slider on the screen to see what each kind of damage does to the wings.'],
    video: ['Prototype recording', 'The prototype as we recorded it.'],
  }[mode];
  return (
    <figure className="kiosk-room">
      <div className="kiosk-wall" aria-hidden="true"><span className="kiosk-light" /></div>
      <div className="kiosk-wrap">
        <div className="kiosk-info">
          <span className="kiosk-k">Interactive display · try it</span>
          <div className="kiosk-modes" role="tablist" aria-label="Display screens">
            {[['home', 'Home'], ['stories', 'Stories of Fragility'], ['sliders', 'Magic Sliders'], ['video', 'Watch the recording']].map(([m, l]) => (
              <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? 'on' : ''} onClick={() => to(m)}>{l}</button>
            ))}
          </div>
          <div className="kiosk-say" key={mode + story + (sl.k || '') + sl.v}>
            <b>{say[0]}</b>
            <p>{say[1]}</p>
            {mode === 'stories' && story > 0 && <p className="kiosk-now">Now showing: {STORIES[story - 1]}</p>}
            {mode === 'sliders' && sl.k && <p className="kiosk-now">{SLIDERS.find((x) => x[0] === sl.k)[1]}: {LEVEL[sl.v]}</p>}
          </div>
          {mode === 'stories' && (
            <div className="kiosk-chips">
              {STORIES.map((t, i) => <button key={t} className={story === i + 1 ? 'on' : ''} onClick={() => setStory(story === i + 1 ? 0 : i + 1)}>{t.split(/ [–—] /)[0]}</button>)}
            </div>
          )}
        </div>

        <div className="kiosk">
          <div className="kiosk-bezel">
            <div className="kiosk-screen">
              {mode === 'video' ? (
                <div className="kiosk-video"><Clip src={video} /></div>
              ) : (
                <>
                  {all.map((n) => <img key={n} src={asset(K(n))} alt="" className={src === K(n) ? 'on' : ''} loading="lazy" />)}
                  {mode === 'home' && (
                    <>
                      <button className="hs hs-fly" style={{ left: '12%', top: '34%', width: '76%', height: '34%' }} onClick={() => { setZoom((z) => !z); setHint(false); }} aria-label={zoom ? 'Zoom back out' : 'Tap the butterfly to look closer'} />
                      <button className="hs hs-btn" style={{ left: '70%', top: '72%', width: '28%', height: '8%' }} onClick={() => to('stories')} aria-label="Stories of Fragility" />
                      <button className="hs hs-btn" style={{ left: '64%', top: '83%', width: '34%', height: '7%' }} onClick={() => to('sliders')} aria-label="Try the Magic Sliders" />
                      {hint && <span className="hs-pulse" style={{ left: '73%', top: '76%' }} aria-hidden="true" />}
                    </>
                  )}
                  {(mode === 'stories' || mode === 'sliders') && (
                    <button className="hs hs-btn" style={{ left: '79%', top: mode === 'stories' ? '13%' : '3.2%', width: '15%', height: '4.6%' }} onClick={() => to('home')} aria-label="Back to the home screen" />
                  )}
                  {mode === 'stories' && DOTS.map(([x, y], i) => (
                    <button key={i} className={`hs hs-dot ${story === i + 1 ? 'on' : ''}`} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setStory(story === i + 1 ? 0 : i + 1)} aria-label={STORIES[i]} />
                  ))}
                  {mode === 'sliders' && SLIDERS.map(([k, label, y]) => (
                    <input key={k} type="range" min="0" max="2" step="1" className="hs-range" style={{ top: `${y}%` }}
                      value={sl.k === k ? sl.v : 0} aria-label={label} aria-valuetext={LEVEL[sl.k === k ? sl.v : 0]}
                      onChange={(e) => setSl({ k, v: Number(e.target.value) })} />
                  ))}
                </>
              )}
            </div>
          </div>
          <span className="kiosk-glow" aria-hidden="true" />
        </div>
      </div>
    </figure>
  );
}

/* ───────────────────────── Findings map (Design Library) ─────────────────────────
   The thematic-analysis chart, redrawn so each line can be read. Point at a need, a space or a
   solution to follow its lines; the weight of a line says how well today's library serves it. */
export function NeedsMap({ src }) {
  const open = useLightbox();
  const ref = useRef(null);
  const seen = useSeen(ref, 0.3);
  const M = libraryMap;
  const [hover, setHover] = useState(null); // node id like 't0'
  const [pin, setPin] = useState(null);
  const [kind, setKind] = useState(null); // filter by line kind
  const [link, setLink] = useState(null);
  const focus = pin || hover;
  const VW = 1200, VH = 660;
  const col = { t: 150, s: 600, o: 1000 };
  const ys = (n, top = 70, bot = 610) => Array.from({ length: n }, (_, i) => top + (i * (bot - top)) / (n - 1));
  const pos = {};
  ys(6).forEach((y, i) => { pos[`t${i}`] = [col.t, y]; });
  ys(3, 150, 530).forEach((y, i) => { pos[`s${i}`] = [col.s, y]; });
  ys(5, 110, 570).forEach((y, i) => { pos[`o${i}`] = [col.o, y]; });
  const name = (id) => ({ t: M.themes, s: M.spaces, o: M.solutions })[id[0]][Number(id.slice(1))];
  const edge = (a, b) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    const sx = x1 + (a[0] === 't' ? 132 : a[0] === 's' ? 64 : 0);
    const ex = x2 - (b[0] === 's' ? 64 : b[0] === 'o' ? 178 : 0);
    const m = (ex - sx) * 0.5;
    return `M${sx},${y1} C${sx + m},${y1} ${ex - m},${y2} ${ex},${y2}`;
  };
  // which links touch the focused node (and, for a theme, where its space leads next)
  const touches = (l, i) => {
    if (!focus) return true;
    if (l[0] === focus || l[1] === focus) return true;
    if (focus[0] === 't') {
      const spaces = M.links.filter((x) => x[0] === focus && x[2] === 'need' && x[1][0] === 's').map((x) => x[1]);
      return spaces.includes(l[0]) && l[1][0] === 'o';
    }
    if (focus[0] === 'o') {
      const spaces = M.links.filter((x) => x[1] === focus && x[0][0] === 's').map((x) => x[0]);
      return spaces.includes(l[1]) && l[2] === 'need';
    }
    return false;
  };
  const lit = new Set();
  M.links.forEach((l, i) => { if (touches(l, i) && (!kind || l[2] === kind)) { lit.add(l[0]); lit.add(l[1]); } });
  const order = { need: 0, part: 1, poor: 2 };
  const drawn = M.links.map((l, i) => ({ l, i })).sort((a, b) => order[a.l[2]] - order[b.l[2]]);

  const describe = () => {
    if (link != null) {
      const l = M.links[link];
      return { k: M.kinds[l[2]].label, h: `${name(l[0])} → ${name(l[1])}`, p: `This ${l[2] === 'need' ? 'thick lavender' : l[2] === 'part' ? 'medium pink' : 'thin coral'} line means ${M.kinds[l[2]].says}.` };
    }
    if (focus) {
      const by = (k, end) => M.links.filter((l) => l[2] === k && (end ? l[1] === focus : l[0] === focus));
      if (focus[0] === 't') {
        const poor = [...new Set(by('poor').map((l) => name(l[1])))];
        const part = [...new Set(by('part').map((l) => name(l[1])))];
        const via = [...new Set(by('need').map((l) => l[1]))];
        const sols = [...new Set(M.links.filter((l) => via.includes(l[0]) && l[1][0] === 'o').map((l) => name(l[1])).concat(via.filter((v) => v[0] === 'o').map(name)))];
        return { k: 'Student need', h: name(focus), rows: [['Poorly addressed by', poor], ['Partially addressed by', part], ['Leads to', sols]] };
      }
      if (focus[0] === 's') {
        return {
          k: 'Current library space', h: name(focus), rows: [
            ['Poorly addresses', [...new Set(by('poor', true).map((l) => name(l[0])))]],
            ['Partially addresses', [...new Set(by('part', true).map((l) => name(l[0])))]],
            ['Points to', [...new Set(by('need').map((l) => name(l[1])))]],
          ],
        };
      }
      const from = M.links.filter((l) => l[1] === focus).map((l) => l[0]);
      return {
        k: 'Potential solution', h: name(focus), rows: [
          ['Reached through', [...new Set(from.filter((x) => x[0] === 's').map(name))]],
          ['Asked for by', [...new Set(M.links.filter((l) => (from.includes(l[1]) && l[2] === 'need' && l[0][0] === 't') || (l[1] === focus && l[0][0] === 't')).map((l) => name(l[0])))]],
        ],
      };
    }
    if (kind) return { k: 'Line weight', h: M.kinds[kind].label, p: `Every ${kind === 'need' ? 'thick lavender' : kind === 'part' ? 'medium pink' : 'thin coral'} line means ${M.kinds[kind].says}.` };
    return null;
  };
  const d = describe();
  const nodeProps = (id) => ({
    onMouseEnter: () => setHover(id), onMouseLeave: () => setHover(null),
    onFocus: () => setHover(id), onBlur: () => setHover(null),
    onClick: () => setPin((p) => (p === id ? null : id)),
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPin((p) => (p === id ? null : id)); } },
    tabIndex: 0, role: 'button', 'aria-pressed': pin === id, 'aria-label': name(id),
    className: `nm-node n-${id[0]} ${focus === id ? 'on' : ''} ${(focus || kind) && !lit.has(id) ? 'dim' : ''}`,
  });
  return (
    <figure className={`nm ${seen ? 'seen' : ''}`} ref={ref}>
      <div className="nm-top">
        <p className="nm-q">{M.title}</p>
        <div className="nm-legend" role="group" aria-label="Line weight">
          {Object.entries(M.kinds).map(([k, v]) => (
            <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(kind === k ? null : k)} onMouseEnter={() => !pin && setKind(k)} onMouseLeave={() => !pin && setKind(null)} aria-pressed={kind === k}>
              <svg width="46" height="14" aria-hidden="true"><line x1="2" x2="44" y1="7" y2="7" stroke={v.color} strokeWidth={v.w} strokeLinecap="round" /></svg>
              {v.label}
            </button>
          ))}
        </div>
      </div>
      <div className="nm-body">
        <div className="nm-chart">
          <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label="How student needs relate to the current library setup and potential improvements">
            <text x={col.t} y="24" className="nm-colh" textAnchor="middle">Thematic analysis themes</text>
            <text x={col.s} y="26" className="nm-colh" textAnchor="middle">Current library spaces</text>
            <text x={col.o} y="26" className="nm-colh" textAnchor="middle">Potential solutions</text>
            <g className="nm-links">
              {drawn.map(({ l, i }) => {
                const on = touches(l, i) && (!kind || l[2] === kind);
                const stage = l[0][0] === 't' && l[1][0] === 's' ? 0 : l[0][0] === 's' ? 1 : 2;
                return (
                  <path key={i} d={edge(l[0], l[1])} className={`nm-l k-${l[2]} ${on ? '' : 'dim'} ${link === i ? 'hot' : ''}`} pathLength="1"
                    style={{ '--c': M.kinds[l[2]].color, '--w': M.kinds[l[2]].w, '--d': `${0.25 + stage * 0.7 + (i % 6) * 0.05}s` }}
                    onMouseEnter={() => setLink(i)} onMouseLeave={() => setLink(null)} />
                );
              })}
            </g>
            {M.themes.map((t, i) => {
              const [x, y] = pos[`t${i}`];
              return (
                <g key={t} {...nodeProps(`t${i}`)} transform={`translate(${x},${y})`}>
                  <rect x="-132" y="-29" width="264" height="58" rx="29" />
                  <text textAnchor="middle" dy="6">{t.replace('/ ', '/')}</text>
                </g>
              );
            })}
            {M.spaces.map((s, i) => {
              const [x, y] = pos[`s${i}`];
              return (
                <g key={s} {...nodeProps(`s${i}`)} transform={`translate(${x},${y})`}>
                  <circle r="64" />
                  {s.split(' ').map((w, k, a) => <text key={k} textAnchor="middle" dy={k * 22 - (a.length - 1) * 11 + 6}>{w}</text>)}
                </g>
              );
            })}
            {M.solutions.map((s, i) => {
              const [x, y] = pos[`o${i}`];
              return (
                <g key={s} {...nodeProps(`o${i}`)} transform={`translate(${x},${y})`}>
                  <rect x="-178" y="-28" width="372" height="56" rx="28" />
                  <text x="8" textAnchor="middle" dy="6">{s}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <aside className="nm-side" aria-live="polite">
          {d ? (
            <div className="nm-card" key={(d.h || '') + (d.k || '')}>
              <span className="nm-k">{d.k}</span>
              <h4>{d.h}</h4>
              {d.p && <p>{d.p}</p>}
              {d.rows && (
                <dl>
                  {d.rows.filter((r) => r[1].length).map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v.map((x) => <span key={x}>{x}</span>)}</dd></div>
                  ))}
                </dl>
              )}
              {pin && <button className="nm-clear" onClick={() => setPin(null)}>Clear selection</button>}
            </div>
          ) : (
            <div className="nm-card intro">
              <span className="nm-k">How to read it</span>
              <h4>Follow a need from left to right</h4>
              <p>Each line is a relationship we found in our thematic analysis. Its weight says how well today’s library serves it: a <em className="c-poor">thin coral</em> line is poorly addressed, a <em className="c-part">medium pink</em> line is partially addressed, and a <em className="c-need">thick lavender</em> line shows the proposed or needed solution.</p>
              <p className="nm-tip">Point at any need, space or solution to follow its lines. Click to keep it selected.</p>
            </div>
          )}
          <button className="nm-orig" onClick={() => open({ src: asset(src), title: 'Findings & Insights', caption: 'The original chart' })}>See the original chart <Arrow dir="up-right" size={12} /></button>
        </aside>
      </div>
    </figure>
  );
}

/* ───────────────────────── Feature deck ─────────────────────────
   Features are dealt like cards. While you scroll, the stage stays put and each feature
   is dealt on top of the last one, as big as the screen allows. The one before tilts back
   into the pile. On small screens the cards simply stack, still full width. */
export function FeatureShow({ items }) {
  const wrap = useRef(null);
  const vids = useRef([]);
  const [i, setI] = useState(0);
  const [pinned, setPinned] = useState(true);
  const [ar, setAr] = useState({});
  const n = items.length;
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px)');
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (!pinned) return undefined;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const span = el.offsetHeight - window.innerHeight;
        const p = Math.max(0, Math.min(0.9999, -r.top / span));
        setI(Math.floor(p * n));
        el.style.setProperty('--fp', ((p * n) % 1).toFixed(3));
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [pinned, n]);
  // only the card on top plays
  useEffect(() => {
    if (!pinned) return;
    vids.current.forEach((list, k) => (list || []).forEach((v) => {
      if (!v) return;
      if (k === i && !reduceMotion()) { v.play().catch(() => {}); } else v.pause();
    }));
  }, [i, pinned]);
  const jump = (k) => {
    const el = wrap.current;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((k + 0.08) / n) * span, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  const media = (it, k) => {
    const list = it.videos || (it.video ? [{ src: it.video }] : []);
    return (
      <div className={`fd-media n${list.length || 1}`}>
        {list.map((v, j) => (
          <figure key={v.src}>
            <video
              ref={(el) => { vids.current[k] = vids.current[k] || []; vids.current[k][j] = el; }}
              src={asset(v.src)} muted loop playsInline preload="metadata" autoPlay={!pinned && !reduceMotion()}
              aria-label={v.caption || it.title}
              onLoadedMetadata={(e) => { const { videoWidth: w, videoHeight: h } = e.currentTarget; if (w && h && j === 0) setAr((o) => ({ ...o, [k]: w / h })); }}
            />
            {v.caption && <figcaption>{v.caption}</figcaption>}
          </figure>
        ))}
        {it.img && <img src={asset(it.img)} alt={it.title} />}
      </div>
    );
  };
  const num = (k) => String(k + 1).padStart(2, '0');
  if (!pinned) {
    return (
      <ol className="fd-list">
        {items.map((it, k) => (
          <li key={it.title} className="fd-item" style={{ '--r': `${k % 2 ? 1.2 : -1.2}deg` }}>
            <div className="fd-item-head"><span className="fd-no">{num(k)}</span><h3>{it.title}</h3></div>
            <div className="fd-card">{media(it, k)}</div>
            <p>{it.text}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="fd" ref={wrap} style={{ height: `${n * 100}vh` }}>
      <div className="fd-pin">
        <div className="fd-stage">
          {items.map((it, k) => (
            <div key={it.title} style={{ '--ar': ar[k] || 1.6 }} className={`fd-card ${(it.videos || []).length > 1 ? 'wide ' : ''}${k === i ? 'on' : k < i ? (k === i - 1 ? 'past' : 'gone') : 'next'}`} aria-hidden={k !== i}>
              {media(it, k)}
            </div>
          ))}
        </div>
        <aside className="fd-side">
          <div className="fd-count" aria-hidden="true">
            <span className="fd-roll"><span style={{ '--i': i }}>{items.map((it, k) => <b key={it.title}>{num(k)}</b>)}</span></span>
            <small>/ {num(n - 1)}</small>
          </div>
          <div className="fd-words" aria-live="polite">
            {items.map((it, k) => (
              <div key={it.title} className={`fd-txt ${k === i ? 'on' : k < i ? 'up' : 'down'}`} aria-hidden={k !== i}>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            ))}
          </div>
          <ol className="fd-index" aria-label="Jump to a feature">
            {items.map((it, k) => (
              <li key={it.title}>
                <button className={k === i ? 'on' : k < i ? 'seen' : ''} onClick={() => jump(k)} aria-current={k === i ? 'step' : undefined}>
                  <span className="fd-bud" aria-hidden="true">✿</span>{it.title}
                  {k === i && <i className="fd-ink" aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
