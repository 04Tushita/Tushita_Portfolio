import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';

/* Fades and lifts content in when it scrolls into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function Arrow({ dir = 'right', size = 16 }) {
  const d = {
    'up-right': 'M4 12L12 4M12 4H5.5M12 4V10.5',
    right: 'M2.5 8H13M13 8L8.5 3.5M13 8L8.5 12.5',
    left: 'M13.5 8H3M3 8L7.5 3.5M3 8L7.5 12.5',
    down: 'M8 2.5V13M8 13L3.5 8.5M8 13L12.5 8.5',
  }[dir];
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LocalTime({ timeZone }) {
  const fmt = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span>{t}</span>;
}

/* ───────── lightbox: click any case-study image to see it full size ───────── */

const LightboxCtx = createContext(() => {});
export const useLightbox = () => useContext(LightboxCtx);

export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  return (
    <LightboxCtx.Provider value={setItem}>
      {children}
      {item && <Viewer item={item} onClose={() => setItem(null)} />}
    </LightboxCtx.Provider>
  );
}

/* Full-screen viewer: zoom in with the wheel, a pinch, a double-click or the buttons,
   drag to look around, and step through a set with the arrows. */
function Viewer({ item, onClose }) {
  const list = item.list || [{ src: item.src, caption: item.caption, title: item.title }];
  const [i, setI] = useState(item.index || 0);
  const [z, setZ] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  const pinch = useRef(null);
  const cur = list[i];
  const reset = () => { setZ(1); setPan({ x: 0, y: 0 }); };
  const go = (d) => { if (list.length < 2) return; setI((k) => (k + d + list.length) % list.length); reset(); };
  const zoomTo = (nz, cx = 0, cy = 0) => {
    nz = Math.max(1, Math.min(5, nz));
    setPan((p) => (nz === 1 ? { x: 0, y: 0 } : { x: cx - ((cx - p.x) * nz) / z, y: cy - ((cy - p.y) * nz) / z }));
    setZ(nz);
  };
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === '+' || e.key === '=') zoomTo(z * 1.5);
      else if (e.key === '-') zoomTo(z / 1.5);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  });
  const rel = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2];
  };
  return (
    <div className="lightbox viewer" role="dialog" aria-modal="true" aria-label={cur.title || 'Image viewer'}>
      <div className="vw-top">
        <span className="vw-count">{list.length > 1 ? `${String(i + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}` : ''}</span>
        <div className="vw-tools">
          <button onClick={() => zoomTo(z / 1.5)} disabled={z <= 1} aria-label="Zoom out">−</button>
          <span className="vw-z">{Math.round(z * 100)}%</span>
          <button onClick={() => zoomTo(z * 1.5)} disabled={z >= 5} aria-label="Zoom in">+</button>
          <button className="vw-fit" onClick={reset} disabled={z === 1}>Fit</button>
        </div>
        <button className="lb-close" aria-label="Close" onClick={onClose}>×</button>
      </div>
      <div
        className={`vw-stage ${z > 1 ? 'zoomed' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget && z === 1) onClose(); }}
        onWheel={(e) => { const [cx, cy] = rel(e); zoomTo(z * (e.deltaY < 0 ? 1.18 : 1 / 1.18), cx, cy); }}
        onDoubleClick={(e) => { const [cx, cy] = rel(e); zoomTo(z > 1 ? 1 : 2.5, cx, cy); }}
        onPointerDown={(e) => { if (z > 1) { drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }; e.currentTarget.setPointerCapture(e.pointerId); } }}
        onPointerMove={(e) => { const d = drag.current; if (d) setPan({ x: d.px + e.clientX - d.x, y: d.py + e.clientY - d.y }); }}
        onPointerUp={() => { drag.current = null; }}
        onTouchStart={(e) => { if (e.touches.length === 2) { const [a, b] = e.touches; pinch.current = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z }; } }}
        onTouchMove={(e) => { if (e.touches.length === 2 && pinch.current) { const [a, b] = e.touches; zoomTo(pinch.current.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch.current.d); } }}
        onTouchEnd={() => { pinch.current = null; }}
      >
        <img
          key={cur.src}
          src={cur.src}
          alt={cur.caption || cur.title || ''}
          draggable="false"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${z})` }}
        />
        {z === 1 && <span className="vw-hint">Scroll, pinch or double-click to zoom · drag to look around</span>}
      </div>
      {list.length > 1 && (
        <>
          <button className="vw-nav prev" onClick={() => go(-1)} aria-label="Previous image"><Arrow dir="left" /></button>
          <button className="vw-nav next" onClick={() => go(1)} aria-label="Next image"><Arrow /></button>
        </>
      )}
      {(cur.title || cur.caption) && (
        <div className="vw-cap">
          {cur.title && <b>{cur.title}</b>}
          {cur.caption && <p>{cur.caption}</p>}
        </div>
      )}
    </div>
  );
}

/* An image that opens in the lightbox. */
export function Img({ src, caption, alt, className = '', zoom = true }) {
  const open = useLightbox();
  const url = asset(src);
  if (!zoom) return <img className={className} src={url} alt={alt || caption || ''} loading="lazy" />;
  return (
    <button type="button" className={`zoomable ${className}`} onClick={() => open({ src: url, caption })} aria-label={`Enlarge image${caption ? `: ${caption}` : ''}`}>
      <img src={url} alt={alt || caption || ''} loading="lazy" />
      <span className="zoom-hint" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M10 2h4v4M6 14H2v-4M14 2l-5 5M2 14l5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </span>
    </button>
  );
}

/* A muted looping clip that only plays while it's on screen. */
export function Clip({ src, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <video
      ref={ref}
      className={`clip ${className}`}
      src={asset(src)}
      poster={asset(src.replace(/\.mp4$/, '-poster.jpg'))}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

/* Counts up to a number when it scrolls into view. Leaves non-numeric values alone. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const target = parseInt(value, 10);
  const plain = String(target) !== String(value);
  const [n, setN] = useState(plain ? value : 0);
  useEffect(() => {
    if (plain) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1100);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <span ref={ref}>{n}</span>;
}

/* Music notes. The background stays plain; when the mouse moves over empty background
   (not over text, pictures, buttons or cards), a few little notes float up and fade away.
   A nod to my love of singing. Off for touch screens and for reduced motion. */
const NOTE_COLORS = ['#7b2d3b', '#c97b84', '#e9a57e', '#c98a2e', '#6d8f74'];
const GLYPHS = ['♪', '♫', '♩', '♬'];
const NOT_BACKGROUND = 'a, button, input, textarea, select, img, video, svg, canvas, figure, p, h1, h2, h3, h4, li, dt, dd, blockquote, label, .pill, .wcard, .player, .editor, .cbar, .nav-row, .note-layer, .lightbox, .foot-card, .footer, .thing, .pola, .jcard, .sides, .cs-hero-card, .zoomable, .vid, .toggle, .cs-viz, .cs-themes, .story-stage';
export function Sparkles() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0, last = 0, lx = 0, ly = 0;
    const notes = [];
    const size = () => { w = window.innerWidth; h = window.innerHeight; cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let k = notes.length - 1; k >= 0; k--) {
        const n = notes[k];
        n.life++;
        const t = n.life / n.max;
        if (t >= 1) { notes.splice(k, 1); continue; }
        n.x += n.vx + Math.sin(n.life * 0.08 + n.ph) * 0.35;
        n.y += n.vy;
        ctx.save();
        ctx.globalAlpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        ctx.translate(n.x, n.y);
        ctx.rotate(n.rot + Math.sin(n.life * 0.05) * 0.2);
        ctx.fillStyle = n.c;
        ctx.font = `600 ${n.s}px "Segoe UI Symbol", "Apple Symbols", "Noto Music", "DejaVu Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.g, 0, 0);
        ctx.restore();
      }
      raf = notes.length ? requestAnimationFrame(tick) : 0;
    };
    const add = (x, y) => {
      notes.push({ x: x + (Math.random() - 0.5) * 16, y: y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 0.5, vy: -0.6 - Math.random() * 0.6,
        s: 16 + Math.random() * 12, rot: (Math.random() - 0.5) * 0.5, ph: Math.random() * 6, life: 0, max: 70 + Math.random() * 30,
        g: GLYPHS[(Math.random() * GLYPHS.length) | 0], c: NOTE_COLORS[(Math.random() * NOTE_COLORS.length) | 0] });
      if (notes.length > 40) notes.shift();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e) => {
      const now = performance.now();
      if (now - last < 110 || Math.hypot(e.clientX - lx, e.clientY - ly) < 26) return;
      if (!e.target.closest || e.target.closest(NOT_BACKGROUND)) return;
      last = now; lx = e.clientX; ly = e.clientY;
      add(e.clientX, e.clientY);
    };
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('resize', size);
    };
  }, []);
  return <canvas ref={ref} className="sparkles" aria-hidden="true" />;
}
