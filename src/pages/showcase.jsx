import React, { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import { useLightbox } from '../components/ui';

/* Ways to show screens, sketches and feature videos.
   Screens sit in one line you can swipe through; feature videos get a full screen of their own. */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const pad = (k) => String(k + 1).padStart(2, '0');
const poster = (src) => asset(src.replace(/\.mp4$/, '-poster.jpg'));

/* A muted looping clip that plays while it is on screen. Tapping it pauses or plays it. */
export function Vid({ src, label, className = '', blend = false }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(true);
  const user = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !user.current && !reduceMotion()) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  const toggle = () => {
    const v = ref.current;
    if (v.paused) { user.current = false; v.play().catch(() => {}); } else { user.current = true; v.pause(); }
  };
  return (
    <div className={`sv ${blend ? 'blend' : ''} ${paused ? 'paused' : ''} ${className}`}>
      <video ref={ref} src={asset(src)} poster={poster(src)} muted loop playsInline preload="metadata"
        onLoadedMetadata={(e) => { const v = e.currentTarget; if (v.videoWidth) v.parentElement.style.setProperty('--ar', (v.videoWidth / v.videoHeight).toFixed(4)); }}
        onPlay={() => setPaused(false)} onPause={() => setPaused(true)} aria-label={label} />
      <button className="sv-tap" onClick={toggle} aria-label={`${paused ? 'Play' : 'Pause'} video: ${label}`}>
        <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
      </button>
    </div>
  );
}

/* Segmented choice with a sliding highlight. */
function Chips({ options, value, onChange, label }) {
  const box = useRef(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  useEffect(() => {
    const place = () => {
      const el = box.current?.querySelector('[aria-pressed="true"]');
      if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [value, options.length]);
  return (
    <div className="chips" role="group" aria-label={label} ref={box}>
      <span className="chips-ind" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} aria-hidden="true" />
      {options.map((o) => (
        <button key={o.key} type="button" aria-pressed={o.key === value} className={o.me ? 'me' : ''} onClick={() => onChange(o.key)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ───────── Line: every screen in one row. Swipe, drag or use the bar underneath.
   Chips on top switch the set (a round, a person, a page) or the fidelity. ───────── */
const FID = [{ key: 'l', label: 'Low-fi' }, { key: 'm', label: 'Mid-fi' }, { key: 'h', label: 'High-fi' }];

export function Line({ sets, label = 'Screens', fidelity = false, tall = false, dark = false, initial }) {
  const open = useLightbox();
  const [setKey, setSetKey] = useState(initial || sets[0].key);
  const [fid, setFid] = useState('h');
  const [i, setI] = useState(0);
  const track = useRef(null);
  const drag = useRef(null);
  const set = sets.find((s) => s.key === setKey) || sets[0];
  const items = set.items;
  const hasFid = fidelity && items.some((it) => it.layers);

  useEffect(() => { setI(0); }, [setKey]);
  const root = useRef(null);
  useEffect(() => {
    const fit = () => { if (root.current) root.current.style.setProperty('--pad', `${Math.max(16, root.current.getBoundingClientRect().left)}px`); };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const nearest = () => {
    const t = track.current;
    if (!t || !t.children.length) return 0;
    const kids = Array.from(t.children);
    const start = t.scrollLeft + kids[0].offsetLeft;
    let best = 0, bd = Infinity;
    kids.forEach((k, j) => { const d = Math.abs(k.offsetLeft - start); if (d < bd) { bd = d; best = j; } });
    if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) best = kids.length - 1;
    return best;
  };
  const go = (j) => {
    const t = track.current;
    const kid = t && t.children[j];
    if (!kid) return;
    t.scrollTo({ left: kid.offsetLeft - t.children[0].offsetLeft, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  const onScroll = () => { const j = nearest(); if (j !== i) setI(j); };
  const down = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, s: track.current.scrollLeft, moved: false };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; track.current.classList.add('dragging'); }
    if (d.moved) track.current.scrollLeft = d.s - dx;
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    const t = track.current;
    t.classList.remove('dragging');
    t.dataset.dragged = '1';
    setTimeout(() => { delete t.dataset.dragged; }, 80);
    go(nearest());
  };
  const click = (j) => {
    if (track.current?.dataset.dragged) return;
    if (j !== i) { go(j); return; }
    const srcOf = (x) => asset(x.layers ? (x.layers[fid] || x.layers.h) : x.src);
    open({ list: items.map((x) => ({ src: srcOf(x), caption: [x.title, x.text].filter(Boolean).join(' · ') })), index: j });
  };

  const options = sets.length > 1 ? sets.map((s) => ({ key: s.key, label: s.label, me: s.me })) : null;
  const cur = items[i] || items[0];
  return (
    <div ref={root} className={`ln ${tall ? 'tall' : ''} ${dark ? 'dark' : ''} ${set.me ? 'mine' : ''}`}>
      {(options || hasFid || items.length > 1) && (
        <div className="ln-top">
          <div className="ln-chips">
            {options && <Chips options={options} value={setKey} onChange={setSetKey} label={`Choose ${label}`} />}
            {hasFid && <Chips options={FID} value={fid} onChange={setFid} label="Choose fidelity" />}
          </div>
          <div className="ln-count" aria-hidden="true"><b>{pad(i)}</b><span>/ {pad(items.length - 1)}</span></div>
        </div>
      )}
      {set.note && <p className="ln-setnote" key={`n-${setKey}`}>{set.note}</p>}
      <div className="ln-bleed">
        <ol className="ln-track" ref={track} key={setKey} tabIndex={0} aria-label={`${label}${set.label ? `: ${set.label}` : ''}`}
          onScroll={onScroll} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
          {items.map((it, j) => {
            const missing = hasFid && it.layers && !it.layers[fid];
            return (
              <li key={j} className={`ln-item ${j === i ? 'on' : ''}`} style={{ '--ar': it.ar || 1.6, '--k': Math.min(j, 6) }}>
                <button type="button" className={`ln-pic ${it.paper ? 'paper' : ''} ${set.me ? 'glow' : ''}`} onClick={() => click(j)}
                  aria-label={`${j === i ? 'Enlarge' : 'Show'} ${it.title || it.alt || `screen ${j + 1}`}`}>
                  {it.layers ? FID.map((f) => it.layers[f.key] && (
                    <img key={f.key} className={`ln-l ${(fid === f.key || (missing && f.key === 'h')) ? 'on' : ''}`} src={asset(it.layers[f.key])} alt={fid === f.key ? `${f.label}: ${it.title || ''}` : ''} loading="lazy" draggable="false" />
                  )) : <img className="ln-l on" src={asset(it.src)} alt={it.alt || it.title || ''} loading="lazy" draggable="false" />}
                  {missing && <span className="ln-badge">Added at high fidelity</span>}
                </button>
                {(it.title || it.text || it.kicker) && (
                  <div className="ln-cap">
                    {it.kicker && <span className="ln-k">{it.kicker}</span>}
                    {it.title && <h4>{it.title}</h4>}
                    {it.text && <p>{it.text}</p>}
                    {it.note && <p className="ln-note"><b>Pain point</b>{it.note}</p>}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      {items.length > 1 && (
        <div className="ln-bar">
          <input type="range" min="0" max={items.length - 1} value={i} onChange={(e) => { const j = +e.target.value; setI(j); go(j); }}
            aria-label={`${label}: choose a screen`} aria-valuetext={`${i + 1} of ${items.length}${cur.title ? `, ${cur.title}` : ''}`}
            style={{ '--p': items.length > 1 ? i / (items.length - 1) : 1 }} />
        </div>
      )}
    </div>
  );
}

/* ───────── Immersive: each feature gets a full screen in the project’s colour.
   While you are inside it, the project bar takes the same colour. ───────── */
function Flies({ n = 7 }) {
  return (
    <div className="flies" aria-hidden="true">
      {Array.from({ length: n }, (_, k) => (
        <svg key={k} className={`fly f${k}`} viewBox="0 0 40 30" width="34" height="26">
          <g className="w l"><path d="M20 15C14 3 4 0 2 5s5 10 18 10c-9 2-13 8-9 11s9-4 9-11z" /></g>
          <g className="w r"><path d="M20 15c6-12 16-15 18-10s-5 10-18 10c9 2 13 8 9 11s-9-4-9-11z" /></g>
        </svg>
      ))}
    </div>
  );
}

export function Immersive({ items, butterflies = false }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => {
      root.classList.toggle('im-on', e.isIntersecting);
    }, { rootMargin: '-45% 0px -50% 0px' });
    io.observe(el);
    const io2 = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) x.target.classList.add('in'); }), { threshold: 0.25 });
    el.querySelectorAll('.im-panel').forEach((p) => io2.observe(p));
    return () => { io.disconnect(); io2.disconnect(); root.classList.remove('im-on'); };
  }, []);
  return (
    <div className={`im ${butterflies ? 'butterfly' : ''}`} ref={box}>
      {items.map((it, k) => {
        const list = it.videos || (it.video ? [{ src: it.video }] : []);
        return (
          <section key={it.title || k} className={`im-panel ${list.length > 1 ? 'two' : ''} ${it.portrait ? 'portrait' : ''}`}>
            {butterflies && <Flies />}
            <div className="im-text">
              {items.length > 1 && <span className="im-no" aria-hidden="true">{pad(k)}</span>}
              {it.title && <h3>{it.title}</h3>}
              {it.text && <p>{it.text}</p>}
            </div>
            <div className="im-media">
              {list.map((v) => (
                <figure key={v.src}>
                  <Vid src={v.src} label={v.caption || it.title || 'Video'} blend={it.blend} />
                  {v.caption && <figcaption>{v.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ───────── Magic Sliders: the kiosk’s own sliders, working. Move one and the wings change. ───────── */
const DAMAGE = [
  { key: 'p', label: 'Predation Damage' },
  { key: 'e', label: 'Environmental Fading' },
  { key: 'm', label: 'Moisture Damage' },
  { key: 'c', label: 'Chemical Damage' },
];
const LEVEL = ['Healthy', 'Medium', 'Severe'];

export function MagicSliders({ base, text }) {
  const [val, setVal] = useState({ p: 0, e: 0, m: 0, c: 0 });
  const box = useRef(null);
  const touched = useRef(false);
  const active = DAMAGE.find((d) => val[d.key] > 0);
  const state = active ? `slide-${active.key}${val[active.key]}` : 'slide-0';
  const all = ['slide-0', ...DAMAGE.flatMap((d) => [`slide-${d.key}1`, `slide-${d.key}2`])];
  const set = (key, v) => { touched.current = true; setVal({ p: 0, e: 0, m: 0, c: 0, [key]: v }); };
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const timers = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || touched.current) return;
      io.disconnect();
      const seq = [['p', 1], ['p', 2], ['e', 2], ['m', 2], ['c', 2], ['p', 0]];
      seq.forEach(([k, v], j) => timers.push(setTimeout(() => { if (!touched.current) setVal({ p: 0, e: 0, m: 0, c: 0, [k]: v }); }, 900 + j * 1300)));
    }, { threshold: 0.6 });
    io.observe(box.current);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);
  return (
    <div className="ms" ref={box}>
      <div className="ms-screen">
        {all.map((s) => (
          <img key={s} src={asset(`${base}/${s}.webp`)} className={s === state ? 'on' : ''}
            alt={s === state ? `Monarch butterfly, ${active ? `${active.label.toLowerCase()}: ${LEVEL[val[active.key]].toLowerCase()}` : 'healthy'}` : ''} />
        ))}
      </div>
      <div className="ms-side">
        <h3>Magic Sliders</h3>
        {text && <p>{text}</p>}
        <div className="ms-controls">
          {DAMAGE.map((d) => (
            <label key={d.key} className={val[d.key] ? 'live' : ''}>
              <span className="ms-l"><b>{d.label}</b><i>{LEVEL[val[d.key]]}</i></span>
              <input type="range" min="0" max="2" step="1" value={val[d.key]} onChange={(e) => set(d.key, +e.target.value)}
                aria-valuetext={LEVEL[val[d.key]]} style={{ '--p': val[d.key] / 2 }} />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
