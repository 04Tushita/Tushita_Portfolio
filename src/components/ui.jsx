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
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === 'Escape' && setItem(null);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item]);
  return (
    <LightboxCtx.Provider value={setItem}>
      {children}
      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setItem(null)}>
          <button className="lb-close" aria-label="Close" onClick={() => setItem(null)}>×</button>
          <div className="lb-scroll" onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.caption || ''} />
          </div>
          {item.caption && <p className="lb-cap">{item.caption}</p>}
        </div>
      )}
    </LightboxCtx.Provider>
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

/* A field of tiny doodles (flowers, stars, hearts, little arches) scattered behind the page.
   They sit quietly at low opacity; when the mouse comes near they bloom, turn and lean away,
   then settle back. Clicking the arch on the home page makes the ones nearby pop.
   Static for touch screens and for people who prefer reduced motion. */
const DOODLE_COLORS = ['#7b2d3b', '#c97b84', '#e9a57e', '#d9a93e', '#7f9a83'];
const KINDS = ['flower', 'star', 'heart', 'arch', 'flower', 'star', 'dot'];
export function Sparkles() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hover = window.matchMedia('(hover: hover)').matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const CELL = 118, R = 150;
    let w = 0, h = 0, ds = [], raf = 0, mx = -999, my = -999, t0 = performance.now();
    const rnd = (a, b) => a + Math.random() * (b - a);
    const build = () => {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ds = [];
      const cols = Math.ceil(w / CELL) + 1, rows = Math.ceil(h / CELL) + 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (Math.random() < 0.18) continue;
        ds.push({ x: c * CELL + rnd(14, CELL - 14), y: r * CELL + rnd(14, CELL - 14), s: rnd(5, 9), rot: rnd(0, 6.28), ph: rnd(0, 6.28),
          kind: KINDS[(Math.random() * KINDS.length) | 0], c: DOODLE_COLORS[(Math.random() * DOODLE_COLORS.length) | 0], k: 0, boost: 0 });
      }
    };
    const shape = (d, size) => {
      ctx.beginPath();
      if (d.kind === 'flower') {
        for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; ctx.moveTo(Math.cos(a) * size * 0.62 + size * 0.42, Math.sin(a) * size * 0.62); ctx.arc(Math.cos(a) * size * 0.62, Math.sin(a) * size * 0.62, size * 0.42, 0, 6.283); }
        ctx.fill();
        ctx.beginPath(); ctx.fillStyle = '#f5ede4'; ctx.arc(0, 0, size * 0.3, 0, 6.283); ctx.fill();
      } else if (d.kind === 'star') {
        const r = size * 1.15;
        ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * 0.15, -r * 0.15, r, 0); ctx.quadraticCurveTo(r * 0.15, r * 0.15, 0, r);
        ctx.quadraticCurveTo(-r * 0.15, r * 0.15, -r, 0); ctx.quadraticCurveTo(-r * 0.15, -r * 0.15, 0, -r); ctx.fill();
      } else if (d.kind === 'heart') {
        const r = size * 0.95;
        ctx.moveTo(0, r * 0.9); ctx.bezierCurveTo(-r * 1.3, 0, -r * 0.7, -r * 1.05, 0, -r * 0.35); ctx.bezierCurveTo(r * 0.7, -r * 1.05, r * 1.3, 0, 0, r * 0.9); ctx.fill();
      } else if (d.kind === 'arch') {
        const r = size * 0.85;
        ctx.moveTo(-r, r); ctx.lineTo(-r, 0); ctx.arc(0, 0, r, Math.PI, 0); ctx.lineTo(r, r); ctx.closePath(); ctx.fill();
      } else {
        ctx.arc(0, 0, size * 0.35, 0, 6.283); ctx.arc(size * 0.9, -size * 0.5, size * 0.22, 0, 6.283); ctx.fill();
      }
    };
    const draw = (now) => {
      const time = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      const off = (window.scrollY * 0.22) % CELL;
      let busy = false;
      for (const d of ds) {
        const y = d.y - off - CELL;
        const dx = d.x - mx, dy = y - my, dist = Math.hypot(dx, dy);
        const target = hover && dist < R ? 1 - dist / R : 0;
        d.k += (target - d.k) * 0.12;
        d.boost *= 0.94;
        const k = Math.min(1, d.k + d.boost);
        if (k > 0.01 || d.boost > 0.01) busy = true;
        const push = k * 16 / Math.max(dist, 1);
        const bob = still ? 0 : Math.sin(time * 0.8 + d.ph) * 2.5;
        ctx.save();
        ctx.translate(d.x + dx * push, y + dy * push + bob);
        ctx.rotate(d.rot + k * 1.6 + (still ? 0 : Math.sin(time * 0.4 + d.ph) * 0.15));
        ctx.globalAlpha = 0.17 + k * 0.75;
        ctx.fillStyle = d.c;
        shape(d, d.s * (1 + k * 1.3));
        ctx.restore();
      }
      return busy;
    };
    const loop = (now) => { draw(now); raf = requestAnimationFrame(loop); };
    build();
    if (still) draw(performance.now()); else raf = requestAnimationFrame(loop);
    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const leave = () => { mx = -999; my = -999; };
    const burst = (e) => ds.forEach((d) => {
      const off = (window.scrollY * 0.22) % CELL;
      const dd = Math.hypot(d.x - e.detail.x, d.y - off - CELL - e.detail.y);
      if (dd < 320) d.boost = 1 - dd / 320;
    });
    const onScroll = () => { if (still) draw(performance.now()); };
    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    window.addEventListener('resize', build);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('sparkle-burst', burst);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      window.removeEventListener('resize', build);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('sparkle-burst', burst);
    };
  }, []);
  return <canvas ref={ref} className="sparkles" aria-hidden="true" />;
}
