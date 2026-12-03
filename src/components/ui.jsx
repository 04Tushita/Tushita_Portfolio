import React, { useEffect, useRef, useState } from 'react';

/* Fades + lifts content in when it scrolls into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Arrow({ dir = 'up-right', size = 14 }) {
  const paths = {
    'up-right': 'M4 12L12 4M12 4H5.5M12 4V10.5',
    right: 'M2.5 8H13M13 8L8.5 3.5M13 8L8.5 12.5',
    left: 'M13.5 8H3M3 8L7.5 3.5M3 8L7.5 12.5',
    down: 'M8 2.5V13M8 13L3.5 8.5M8 13L12.5 8.5',
  };
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={paths[dir]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/*
 * Designed placeholder for images that aren't ready yet.
 * Pass `src` to show a real image instead.
 */
export function Placeholder({ label, ratio = '16/9', src, alt, variant = 'screen', className = '' }) {
  if (src) {
    return (
      <div className={`media ${className}`} style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt || label || ''} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={`media placeholder ph-${variant} ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={`Placeholder: ${label}`}>
      <div className="ph-frame" aria-hidden="true">
        <div className="ph-bar">
          <i /><i /><i />
        </div>
        <div className="ph-body">
          <div className="ph-side"><span /><span /><span /><span /></div>
          <div className="ph-main">
            <span className="ph-line w60" />
            <span className="ph-line w40" />
            <span className="ph-block" />
          </div>
        </div>
      </div>
      {label && <span className="ph-label">{label}</span>}
    </div>
  );
}

/* Live local time for a given timezone. */
export function LocalTime({ timeZone }) {
  const fmt = () =>
    new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span>{t}</span>;
}
