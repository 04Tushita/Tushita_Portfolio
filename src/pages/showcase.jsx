import React, { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';

/* Big, scroll-led ways to show screens, sketches and features.
   Nothing here needs a click: everything moves as you scroll, and every caption is real text. */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t) => 1 - (1 - t) ** 3;
const pad = (k) => String(k + 1).padStart(2, '0');
const poster = (src) => asset(src.replace(/\.mp4$/, '-poster.jpg'));

/* Run fn(rect) on every animation frame while scrolling. */
function useScroll(ref, fn, deps = []) {
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { if (ref.current) fn(ref.current.getBoundingClientRect(), ref.current); });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function useWide(q = '(min-width: 900px) and (min-height: 560px)') {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [q]);
  return wide;
}

/* A muted looping clip that plays while it is on screen. Tapping it pauses or plays it. */
export function Vid({ src, label, className = '', blend = false, active }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);
  const user = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    if (active !== undefined) {
      if (active && !user.current && !reduceMotion()) v.play().catch(() => {}); else v.pause();
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !user.current && !reduceMotion()) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [src, active]);
  const toggle = () => {
    const v = ref.current;
    user.current = true;
    if (v.paused) { user.current = false; v.play().catch(() => {}); } else v.pause();
  };
  return (
    <div className={`sv ${blend ? 'blend' : ''} ${paused ? 'paused' : ''} ${className}`}>
      <video ref={ref} src={asset(src)} poster={poster(src)} muted loop playsInline preload="metadata"
        onPlay={() => setPaused(false)} onPause={() => setPaused(true)} aria-label={label} />
      <button className="sv-tap" onClick={toggle} aria-label={`${paused ? 'Play' : 'Pause'} video: ${label}`}>
        <span aria-hidden="true">{paused ? '▶ Play' : '❚❚ Pause'}</span>
      </button>
    </div>
  );
}

/* ───────── Reel: each feature opens up to the full width of the window as it scrolls in ───────── */
export function Reel({ items }) {
  return (
    <div className="rl">
      {items.map((it, k) => <ReelItem key={it.title} it={it} k={k} />)}
    </div>
  );
}

function ReelItem({ it, k }) {
  const box = useRef(null);
  const frame = useRef(null);
  const list = it.videos || (it.video ? [{ src: it.video }] : []);
  useScroll(box, (r) => {
    const f = frame.current;
    if (!f) return;
    if (reduceMotion() || window.innerWidth < 700) { f.style.setProperty('--s', 1); f.style.setProperty('--rad', '0px'); return; }
    const vh = window.innerHeight;
    const p = ease(clamp((vh - r.top) / (vh * 0.85)));
    const s0 = Math.min(0.92, (document.querySelector('.wrap')?.clientWidth || window.innerWidth * 0.86) / window.innerWidth);
    const s = s0 + (1 - s0) * p;
    f.style.setProperty('--s', s.toFixed(4));
    f.style.setProperty('--rad', `${(28 * (1 - p)) / s}px`);
  });
  return (
    <section className="rl-item" ref={box}>
      <div className="rl-head">
        <span className="rl-no" aria-hidden="true">{pad(k)}</span>
        <h3>{it.title}</h3>
        <p>{it.text}</p>
      </div>
      <div className="rl-bleed">
        <div className={`rl-frame n${list.length || 1}`} ref={frame}>
          {list.map((v) => (
            <figure key={v.src}>
              <Vid src={v.src} label={v.caption || it.title} />
              {v.caption && <figcaption>{v.caption}</figcaption>}
            </figure>
          ))}
          {it.img && <img src={asset(it.img)} alt={it.title} />}
        </div>
      </div>
    </section>
  );
}

/* ───────── Film: screens or sketches, one after another, as large as the window allows.
   The stage stays put while you scroll; each frame fades into the next. A frame can have
   layers (low, mid, high fidelity) that develop one into the next as you keep scrolling. ───────── */
export function Film({ frames, label, layerNames = ['Low fidelity', 'Mid fidelity', 'High fidelity'], tone = 'paper', id }) {
  const wide = useWide();
  const box = useRef(null);
  const stage = useRef(null);
  const [cur, setCur] = useState({ i: 0, layer: 0, p: 0 });
  const weights = frames.map((f) => ((f.layers || []).length > 1 ? 1.7 : 1));
  const total = weights.reduce((a, b) => a + b, 0);
  const starts = weights.reduce((acc, w, i) => { acc.push(i ? acc[i - 1] + weights[i - 1] : 0); return acc; }, []);
  useScroll(box, (r, el) => {
    if (!wide || !stage.current) return;
    const span = el.offsetHeight - window.innerHeight;
    const g = clamp(-r.top / span, 0, 0.99999) * total;
    let i = 0;
    while (i < frames.length - 1 && g >= starts[i + 1]) i++;
    const figs = stage.current.children;
    let layerNow = 0;
    for (let k = 0; k < figs.length; k++) {
      const fig = figs[k];
      const d = (g - starts[k]) / weights[k]; // 0..1 inside frame k
      let o = 0, y = 0;
      if (k === i) { o = d > 0.88 && k < frames.length - 1 ? 1 - (d - 0.88) / 0.12 : 1; y = d > 0.88 && k < frames.length - 1 ? -(d - 0.88) * 30 : 0; }
      else if (k === i + 1) { const dn = (g - starts[i]) / weights[i]; o = dn > 0.88 ? (dn - 0.88) / 0.12 : 0; y = (1 - o) * 4; }
      fig.style.opacity = o.toFixed(3);
      fig.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0) scale(${(0.985 + o * 0.015).toFixed(4)})`;
      fig.style.visibility = o > 0.001 ? 'visible' : 'hidden';
      if (Math.abs(k - i) <= 2) fig.querySelectorAll('img[data-src]').forEach((im) => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
      const ls = fig.querySelectorAll('.fm-l');
      if (ls.length > 1 && k === i) {
        const dd = clamp(d / 0.88);
        ls.forEach((l, j) => {
          if (!j) return;
          const a = clamp((dd - (0.2 + (j - 1) * 0.32)) / 0.12);
          l.style.opacity = a.toFixed(3);
          if (a > 0.5) layerNow = j;
        });
      }
    }
    if (i !== cur.i || layerNow !== cur.layer) setCur({ i, layer: layerNow });
    el.style.setProperty('--fp', ((i + 1) / frames.length).toFixed(4));
  }, [wide, frames.length, cur.i, cur.layer]);

  if (!wide) {
    return (
      <ol className={`fm-list tone-${tone}`} aria-label={label}>
        {frames.map((f, k) => (
          <li key={k}>
            {(f.layers || [f]).length > 1 ? (
              <div className="fm-list-layers">
                {f.layers.map((l, j) => <figure key={l.src}><img src={asset(l.src)} alt={`${layerNames[j]}: ${f.title || ''}`} loading="lazy" /><figcaption>{layerNames[j]}</figcaption></figure>)}
              </div>
            ) : <img src={asset((f.layers ? f.layers[0] : f).src)} alt={f.alt || f.title || ''} loading="lazy" />}
            <div className="fm-list-cap">
              {f.kicker && <span className="fm-kicker">{f.kicker}</span>}
              {f.title && <h4>{f.title}</h4>}
              {f.text && <p>{f.text}</p>}
              {f.note && <p className="fm-note"><b>Pain point</b>{f.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }
  const f = frames[cur.i];
  const nl = (f.layers || []).length;
  return (
    <>
    <a className="fm-skip" href={`#${id || 'film'}-end`}>Skip past {label}</a>
    <div className={`fm tone-${tone}`} ref={box} style={{ height: `${total * 38 + 100}vh` }}>
      <div className="fm-pin">
        <div className="fm-stage" ref={stage} aria-hidden="true">
          {frames.map((fr, k) => {
            const layers = fr.layers || [{ src: fr.src }];
            const ar = fr.ar || 1.6;
            return (
              <figure key={k} className="fm-fr" style={{ '--ar': ar, opacity: k ? 0 : 1, visibility: k ? 'hidden' : 'visible' }}>
                <div className={`fm-pic ${fr.paper ? 'paper' : ''}`}>
                  {layers.map((l, j) => (
                    <img key={l.src} className="fm-l" style={j ? { opacity: 0 } : undefined} {...(k < 3 ? { src: asset(l.src) } : { 'data-src': asset(l.src) })} alt="" draggable="false" />
                  ))}
                </div>
              </figure>
            );
          })}
        </div>
        <div className="fm-side">
          <div className="fm-count"><b>{pad(cur.i)}</b><span>/ {pad(frames.length - 1)}</span></div>
          <div className="fm-cap" key={cur.i}>
            {f.kicker && <span className="fm-kicker">{f.kicker}</span>}
            {f.title && <h4>{f.title}</h4>}
            {f.text && <p>{f.text}</p>}
            {f.note && <p className="fm-note"><b>Pain point</b>{f.note}</p>}
          </div>
          {nl > 1 && (
            <ol className="fm-fid" aria-hidden="true">
              {layerNames.slice(0, nl).map((n, j) => <li key={n} className={j === cur.layer ? 'on' : j < cur.layer ? 'done' : ''}>{n}</li>)}
            </ol>
          )}
          <span className="fm-bar" aria-hidden="true"><i /></span>
          <p className="fm-hint" aria-hidden="true">{cur.i === frames.length - 1 ? 'That’s all of them.' : 'Keep scrolling'}</p>
        </div>
      </div>
      <ol className="sr-only" aria-label={label}>
        {frames.map((fr, k) => (
          <li key={k}>{[fr.kicker, fr.title, fr.text].filter(Boolean).join('. ')}{fr.alt ? `. ${fr.alt}` : ''}</li>
        ))}
      </ol>
    </div>
    <span id={`${id || 'film'}-end`} tabIndex={-1} />
    </>
  );
}

/* ───────── Corridor: a walk down the museum corridor. Each stop is one thing a visitor experiences.
   The green-screen clips are blended into the dark corridor so you see yourself standing in it. ───────── */
export function Corridor({ items }) {
  const wide = useWide();
  const box = useRef(null);
  const [i, setI] = useState(0);
  const n = items.length;
  useScroll(box, (r, el) => {
    if (!wide) return;
    const span = el.offsetHeight - window.innerHeight;
    const p = clamp(-r.top / span, 0, 0.9999);
    const k = Math.floor(p * n);
    el.style.setProperty('--walk', p.toFixed(4));
    el.style.setProperty('--sp', ((p * n) % 1).toFixed(4));
    if (k !== i) setI(k);
  }, [wide, i, n]);
  const scene = (it, k, on) => {
    const vids = it.videos || [{ src: it.video }];
    return (
      <div className={`cr-scene s${k} ${on ? 'on' : ''}`} key={it.title} aria-hidden={wide && !on}>
        <div className="cr-floorgrid" aria-hidden="true" />
        {k === 0 && <div className="cr-wall"><Vid src={vids[0].src} label={it.title} active={wide ? on : undefined} /></div>}
        {k === 1 && (
          <div className="cr-pair">
            <div className="cr-figure"><Vid src={vids[0].src} label={vids[0].caption || it.title} blend active={wide ? on : undefined} /><p className="cr-note">{vids[0].caption}</p></div>
            <div className="cr-floor"><Vid src={vids[1].src} label={vids[1].caption || it.title} blend active={wide ? on : undefined} /><p className="cr-note">{vids[1].caption}</p></div>
          </div>
        )}
        {k >= 2 && <div className="cr-figure solo"><Vid src={vids[0].src} label={it.title} blend active={wide ? on : undefined} /></div>}
      </div>
    );
  };
  if (!wide) {
    return (
      <div className="cr cr-list">
        {items.map((it, k) => (
          <section key={it.title} className="cr-stop">
            <span className="cr-k">Stop {pad(k)}</span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            <div className="cr-room">{scene(it, k, true)}</div>
          </section>
        ))}
      </div>
    );
  }
  return (
    <div className="cr" ref={box} style={{ height: `${n * 110 + 60}vh` }}>
      <div className="cr-pin">
        <div className="cr-room" aria-hidden="false">
          <div className="cr-motes" aria-hidden="true">{Array.from({ length: 14 }, (_, j) => <i key={j} style={{ '--x': `${(j * 37) % 100}%`, '--d': `${(j % 7) * -1.3}s`, '--z': `${0.5 + (j % 4) * 0.25}` }} />)}</div>
          {items.map((it, k) => scene(it, k, k === i))}
        </div>
        <div className="cr-cap" aria-live="polite">
          <span className="cr-k">Stop {pad(i)} of {pad(n - 1)}</span>
          <h3 key={`t${i}`}>{items[i].title}</h3>
          <p key={`p${i}`}>{items[i].text}</p>
          <ol className="cr-map" aria-hidden="true">{items.map((it, k) => <li key={it.title} className={k === i ? 'on' : k < i ? 'done' : ''}><span>{it.title}</span></li>)}</ol>
        </div>
      </div>
    </div>
  );
}

/* ───────── The interactive display, mounted on the corridor wall like the real thing ───────── */
export function MuseumDisplay({ video, title = 'Monarch Butterfly', latin = 'Danaus plexippus', text }) {
  const box = useRef(null);
  useScroll(box, (r, el) => {
    const vh = window.innerHeight;
    el.style.setProperty('--lit', ease(clamp((vh - r.top) / (vh * 0.7))).toFixed(3));
  });
  return (
    <div className="md" ref={box}>
      <div className="md-wall">
        <div className="md-beam" aria-hidden="true" />
        <div className="md-case" aria-hidden="true">
          <span className="md-pin" />
          <svg viewBox="0 0 120 80" className="md-fly"><path d="M60 40C48 14 18 6 10 18s12 30 50 22c-30 8-40 26-28 34s28-12 28-34c0 22 16 42 28 34s2-26-28-34c38 8 58-10 50-22S72 14 60 40z" /></svg>
          <span className="md-tag">Preserved specimen</span>
        </div>
        <div className="md-screen">
          <div className="md-bezel"><Vid src={video} label="Recording of the interactive display prototype" /></div>
          <span className="md-stand" aria-hidden="true" />
        </div>
        <div className="md-placard">
          <span className="md-k">Interactive display</span>
          <b>{title}</b>
          <i>{latin}</i>
          {text && <p>{text}</p>}
        </div>
      </div>
      <div className="md-floor" aria-hidden="true" />
    </div>
  );
}

/* ───────── Screens as a row of displays you walk past. Vertical scroll moves the row sideways;
   the display in front of you is lit, the others wait in the dark. ───────── */
export function DisplayWalk({ groups }) {
  const wide = useWide();
  const box = useRef(null);
  const track = useRef(null);
  const all = groups.flatMap((g, gi) => g.items.map((it, j) => ({ ...it, group: g.title, gi, first: j === 0 })));
  useScroll(box, (r, el) => {
    if (!wide || !track.current) return;
    const span = el.offsetHeight - window.innerHeight;
    const p = clamp(-r.top / span);
    const t = track.current;
    const max = t.scrollWidth - window.innerWidth;
    const x = -p * max;
    t.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    const mid = window.innerWidth / 2;
    Array.from(t.querySelectorAll('.dw-unit')).forEach((u) => {
      const b = u.getBoundingClientRect();
      const d = clamp(Math.abs(b.left + b.width / 2 - mid) / (window.innerWidth * 0.55));
      u.style.setProperty('--near', (1 - d).toFixed(3));
      const flip = u.querySelectorAll('img.dw-flip');
      if (flip.length > 1) {
        const q = clamp((mid - b.left) / b.width + 0.5);
        const idx = Math.min(flip.length - 1, Math.floor(q * flip.length));
        flip.forEach((im, j) => { im.style.opacity = j === idx ? 1 : 0; });
      }
    });
  }, [wide]);
  const unit = (it, k) => (
    <figure className={`dw-unit ${it.first ? 'first' : ''}`} key={k}>
      {it.first && <span className="dw-group">{it.group}</span>}
      <div className="dw-screen">
        {(it.states || [it.src]).map((s, j) => <img key={s} className={it.states ? 'dw-flip' : ''} style={it.states && j ? { opacity: 0 } : undefined} src={asset(s)} alt={j ? '' : it.alt} loading="lazy" />)}
      </div>
      <figcaption>{it.caption}</figcaption>
    </figure>
  );
  if (!wide) {
    return (
      <div className="dw dw-list">
        {groups.map((g) => (
          <section key={g.title}>
            <h3 className="dw-h">{g.title}</h3>
            <div className="dw-row">{g.items.map((it, k) => unit({ ...it, src: it.src || it.states[0], states: undefined, first: false }, k))}</div>
          </section>
        ))}
      </div>
    );
  }
  return (
    <div className="dw" ref={box} style={{ height: `${all.length * 42 + 100}vh` }}>
      <div className="dw-pin">
        <div className="dw-track" ref={track}>{all.map(unit)}</div>
        <p className="dw-hint" aria-hidden="true">Scroll to walk past the displays →</p>
      </div>
    </div>
  );
}

/* ───────── 3D model views laid out like plates on a blueprint, tilting up as they arrive ───────── */
export function Blueprint({ items, caption, video }) {
  return (
    <div className="bp">
      <div className="bp-grid">
        {video && (
          <figure className="bp-plate wide bp-video">
            <span className="bp-k">Walkthrough</span>
            <Vid src={video} label="Walkthrough of the 3D corridor model" />
            <i className="bp-c tl" /><i className="bp-c tr" /><i className="bp-c bl" /><i className="bp-c br" />
          </figure>
        )}
        {items.map((it, k) => <Plate key={it.src} it={it} k={k} />)}
      </div>
      {caption && <p className="bp-cap">{caption}</p>}
    </div>
  );
}

function Plate({ it, k }) {
  const ref = useRef(null);
  useScroll(ref, (r, el) => {
    if (reduceMotion()) { el.style.setProperty('--tilt', 0); return; }
    const vh = window.innerHeight;
    el.style.setProperty('--tilt', (1 - ease(clamp((vh - r.top) / (vh * 0.6)))).toFixed(3));
  });
  return (
    <figure className={`bp-plate ${it.wide ? 'wide' : ''}`} ref={ref}>
      <span className="bp-k">View {pad(k)}</span>
      <img src={asset(it.src)} alt={it.alt || `3D model of the corridor, view ${k + 1}`} loading="lazy" />
      <i className="bp-c tl" /><i className="bp-c tr" /><i className="bp-c bl" /><i className="bp-c br" />
    </figure>
  );
}
