import React, { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import { useLightbox } from '../components/ui';

/* Ways to show screens, sketches and feature videos.
   Screens sit in one line you can swipe through; feature videos get a full screen of their own. */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const pad = (k) => String(k + 1).padStart(2, '0');
const poster = (src) => asset(src.replace(/\.mp4$/, '-poster.jpg'));

/* A muted looping clip that plays while it is on screen. Tapping it pauses or plays it. */
export function Vid({ src, label, className = '', blend = false, active = true, tap = true }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(true);
  const user = useRef(false);
  const seen = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const sync = () => {
      if (seen.current && active && !user.current && !reduceMotion()) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; sync(); }, { threshold: 0.3 });
    io.observe(v);
    if (active) { try { v.currentTime = 0; } catch (e) { /* not loaded yet */ } }
    sync();
    return () => io.disconnect();
  }, [src, active]);
  const toggle = () => {
    const v = ref.current;
    if (v.paused) { user.current = false; v.play().catch(() => {}); } else { user.current = true; v.pause(); }
  };
  return (
    <div className={`sv ${blend ? 'blend' : ''} ${paused ? 'paused' : ''} ${className}`}>
      <video ref={ref} src={asset(src)} poster={poster(src)} muted loop playsInline preload="metadata"
        onLoadedMetadata={(e) => { const v = e.currentTarget; if (v.videoWidth) v.parentElement.style.setProperty('--ar', (v.videoWidth / v.videoHeight).toFixed(4)); }}
        onPlay={() => setPaused(false)} onPause={() => setPaused(true)} aria-label={label} />
      {tap && <button className="sv-tap" onClick={toggle} aria-label={`${paused ? 'Play' : 'Pause'} video: ${label}`}>
        <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
      </button>}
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
    </div>
  );
}

/* ───────── Immersive: each feature gets a full screen in the project’s colour.
   While you are inside it, the project bar takes the same colour. ───────── */
const imOn = new Set();
const markIm = (id, on) => { if (on) imOn.add(id); else imOn.delete(id); document.documentElement.classList.toggle('im-on', imOn.size > 0); };

/* Feature videos share one pinned screen. Scrolling swaps the feature in place instead of moving to a new page. */
export function Immersive({ items }) {
  const box = useRef(null);
  const [i, setI] = useState(0);
  const n = items.length;
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const id = {};
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      markIm(id, r.top < vh * 0.5 && r.bottom > vh * 0.5);
      const span = r.height - vh;
      const prog = span > 0 ? Math.min(0.9999, Math.max(0, -r.top / span)) : 0;
      setI(Math.floor(prog * n));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); markIm(id, false); };
  }, [n]);
  const go = (k) => {
    const el = box.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * (k + 0.5)) / n, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  return (
    <div className={`im ${n > 1 ? 'multi' : 'single'}`} ref={box} style={{ '--n': n }}>
      <div className="im-stick">
        {items.map((it, k) => {
          const list = it.videos || (it.video ? [{ src: it.video }] : []);
          const cls = [it.full ? `full side-${it.side || 'left'}` : '', it.fit === 'contain' ? 'fit-contain' : '', list.length > 1 ? 'two' : '', it.portrait ? 'portrait' : '', k === i ? 'on' : k < i ? 'past' : ''].join(' ');
          return (
            <section key={(it.title || '') + k} className={`im-panel ${cls}`} aria-hidden={k !== i} style={{ ...(it.bg ? { '--im-bg': it.bg } : {}), ...(it.shift ? { '--shift': it.shift } : {}), ...(it.zoom ? { '--zoom': it.zoom } : {}), ...(it.fit ? { '--fit': it.fit } : {}) }}>
              <div className="im-text">
                {n > 1 && <span className="im-no" aria-hidden="true">{pad(k)}</span>}
                {it.kicker && <span className="im-kick">{it.kicker}</span>}
                {it.title && <h3>{it.title}</h3>}
                {it.text && <p>{it.text}</p>}
                {it.more && <p className="im-more">{it.more}</p>}
              </div>
              <div className="im-media">
                {list.map((v) => (
                  <figure key={v.src}>
                    <Vid src={v.src} label={v.caption || it.title || 'Video'} blend={it.blend} active={k === i} tap={false} />
                    {v.caption && <figcaption>{v.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
        {n > 1 && (
          <ol className="im-rail" aria-label="Features">
            {items.map((it, k) => (
              <li key={k}>
                <button type="button" className={k === i ? 'on' : k < i ? 'done' : ''} onClick={() => go(k)} aria-current={k === i ? 'step' : undefined}>
                  <span>{pad(k)}</span><em>{it.title}</em>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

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

/* Sounds kept in Google Drive: each opens its own small player when chosen. */
const drive = (id) => `https://drive.google.com/file/d/${id}/preview`;
export function Sounds({ groups }) {
  const [on, setOn] = useState(null);
  const audio = useRef(null);
  useEffect(() => () => audio.current && audio.current.pause(), []);
  const play = (id, src) => {
    if (audio.current) audio.current.pause();
    if (on === id) { setOn(null); return; }
    const a = new Audio(src ? asset(src) : `https://drive.google.com/uc?export=download&id=${id}`);
    a.onended = () => setOn(null);
    audio.current = a;
    setOn(id);
    a.play().catch(() => setOn(null));
  };
  return (
    <div className="snd">
      {groups.map((g) => (
        <div key={g.title} className="snd-g">
          <div className="snd-h">
            <h4>{g.title}</h4>
            {g.text && <p>{g.text}</p>}
          </div>
          <ul className="snd-list">
            {g.items.map((it) => (
              <li key={it.id} className={`${it.chosen ? 'chosen' : ''} ${on === it.id ? 'open' : ''}`}>
                <button type="button" onClick={() => play(it.id, it.src)} aria-pressed={on === it.id}>
                  <span className="snd-play" aria-hidden="true">{on === it.id ? '❚❚' : '▶'}</span>
                  <b>{it.name}</b>
                  {it.chosen && <span className="snd-pick">Chosen</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* A film kept in Google Drive, loaded only when someone presses play. */
export function DriveVideo({ id, poster, title }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="dvid">
      <div className="dvid-box">
        {on ? <iframe src={drive(id)} title={title} allow="autoplay; fullscreen" allowFullScreen /> : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
            {poster && <img src={asset(poster)} alt="" />}
            <span className="dvid-play" aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

/* A persona as a card, built from the persona board. */
export function PersonaCard({ b }) {
  return (
    <div className="pc">
      <div className="pc-who">
        {b.avatar && <img className="pc-av" src={asset(b.avatar)} alt="" />}
        <div>
          <h3>{b.name}</h3>
          {b.bio && <p className="pc-bio">{b.bio}</p>}
          {b.facts && (
            <dl className="pc-facts">
              {b.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
        </div>
      </div>
      <div className="pc-cond">
        <span className="pc-k">{b.condLabel || 'Condition'}</span>
        <h4>{b.condition}</h4>
        <ul>{b.signs.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      <figure className="pc-note">
        {b.image && <img src={asset(b.image)} alt={b.imageAlt || ''} />}
        <blockquote>{b.note}</blockquote>
        {b.source && <figcaption><a href={b.source} target="_blank" rel="noreferrer">Source: {b.sourceName || 'National Eye Institute'}</a></figcaption>}
      </figure>
    </div>
  );
}

/* Keyboard rules as real keys. Press a key while the list is focused and its rules light up. */
const KEYNAME = { ArrowUp: '▲', ArrowDown: '▼', ArrowLeft: '◀', ArrowRight: '▶', Tab: 'TAB', Enter: 'ENTER', Shift: 'SHIFT', Alt: 'OPTION' };
export function KeyRules({ rows, title }) {
  const [down, setDown] = useState(null);
  const onKey = (e) => {
    const k = KEYNAME[e.key] || (e.key.length === 1 ? e.key.toUpperCase() : null);
    if (!k) return;
    if (k === 'TAB') return;
    if (e.key.startsWith('Arrow')) e.preventDefault();
    setDown(k);
  };
  const isKey = (t) => t !== '+' && t !== 'or';
  return (
    <div className="kr" tabIndex={0} onKeyDown={onKey} onKeyUp={() => setDown(null)} onBlur={() => setDown(null)} aria-label={title}>
      {rows.map((r) => {
        const hit = down && r.keys.some((t) => t === down || (down === 'ENTER' && t === 'RETURN'));
        return (
          <div key={r.label} className={`kr-row ${hit ? 'hit' : ''}`}>
            <span className="kr-label">{r.label}</span>
            <span className="kr-keys">
              {r.keys.map((t, k) => (isKey(t)
                ? <kbd key={k} className={t.length === 1 && /[▲▼◀▶]/.test(t) ? 'arrow' : ''}>{t}</kbd>
                : <i key={k}>{t}</i>))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* A workflow tree: each segment, what Aisha does and how the AI helps. */
export function Segments({ groups, photo, photoCaption }) {
  return (
    <div className={`seg2 ${photo ? 'with-photo' : ''}`}>
      {photo && (
        <figure className="seg2-photo">
          <img src={asset(photo)} alt="" />
          {photoCaption && <figcaption>{photoCaption}</figcaption>}
        </figure>
      )}
      <div className="seg2-board">
        {groups.map((g) => (
          <div key={g.name} className="seg2-g" style={{ '--cols': g.segments.length }}>
            <span className="seg2-top">{g.name}</span>
            <div className="seg2-cols">
              {g.segments.map((s) => (
                <div key={s.name} className="seg2-col">
                  <b className="seg2-name">{s.name}</b>
                  {s.steps.map((st, k) => <span key={k} className={`seg2-step ${st.ai ? 'ai' : ''}`}>{st.ai && <em>AI</em>}{st.text}</span>)}
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="seg2-key"><span className="seg2-step mini" /> What Aisha does <span className="seg2-step mini ai" /> Where the AI helps</p>
      </div>
    </div>
  );
}

/* The research timeline as a climbing staircase of methods across two phases. */
export function Staircase({ phases, steps }) {
  const n = steps.length;
  return (
    <div className="stair" style={{ '--n': n }}>
      <div className="stair-phases">
        {phases.map((p) => <span key={p.name} style={{ '--from': p.from, '--to': p.to }}>{p.name}</span>)}
      </div>
      <ol className="stair-steps">
        {steps.map((s, k) => {
          const ph = phases.findIndex((p) => k >= p.from && k < p.to);
          return (
            <li key={s} className={`ph${ph}`} style={{ '--k': k }}>
              <span className="stair-bar" />
              <span className="stair-n">{String(k + 1).padStart(2, '0')}</span>
              <span className="stair-t">{s}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* Interview insights as cards: the finding in large type, what we heard under it. */
export function Insights({ rows }) {
  return (
    <ol className="ins">
      {rows.map(([title, text], k) => (
        <li key={title} style={{ '--k': k }}>
          <span className="ins-n">{String(k + 1).padStart(2, '0')}</span>
          <h4>{title}</h4>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

/* The display's screens as an exhibit: slim panels side by side; the one you point at opens up. */
export function Exhibit({ items }) {
  const open = useLightbox();
  const groups = [];
  items.forEach((it, k) => {
    let g = groups.find((x) => x.name === it.group);
    if (!g) { g = { name: it.group, list: [] }; groups.push(g); }
    g.list.push({ ...it, k });
  });
  const all = items.map((x) => ({ src: asset(x.src), caption: `${x.group} · ${x.label}` }));
  return (
    <div className="exh2">
      {groups.map((g) => (
        <section key={g.name} className="exh2-g" aria-label={g.name}>
          <h4><span>{g.name}</span><i>{g.list.length} {g.list.length === 1 ? 'screen' : 'screens'}</i></h4>
          <ul>
            {g.list.map((it) => (
              <li key={it.src}>
                <button type="button" onClick={() => open({ list: all, index: it.k })} aria-label={`View larger: ${it.group}, ${it.label}`}>
                  <img src={asset(it.src)} alt="" loading="lazy" />
                  <span className="exh2-zoom" aria-hidden="true">⤢</span>
                </button>
                <span className="exh2-cap">{it.label}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
