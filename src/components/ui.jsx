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
