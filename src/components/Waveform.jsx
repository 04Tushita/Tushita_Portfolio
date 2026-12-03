import React, { useEffect, useRef, useState } from 'react';
import { LocalTime } from './ui';

// C major pentatonic across two octaves: gentle, never sounds "wrong".
const NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

let ctx;
function playNote(freq) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, now);
    out.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
    out.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2400;
    filter.connect(out);
    out.connect(ctx.destination);
    [
      ['sine', 1, 1],
      ['triangle', 2, 0.18],
    ].forEach(([type, mult, vol]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq * mult;
      g.gain.value = vol;
      o.connect(g);
      g.connect(filter);
      o.start(now);
      o.stop(now + 1.7);
    });
  } catch (e) {
    /* audio not available: the wave still moves */
  }
}

export default function Waveform() {
  const wrap = useRef(null);
  const bars = useRef([]);
  const pointer = useRef({ x: -1, active: false });
  const impulses = useRef([]);
  const lastNote = useRef(-1);
  const [count, setCount] = useState(64);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const measure = () => setCount(Math.max(28, Math.min(96, Math.floor(el.clientWidth / 13))));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    const start = performance.now();
    const frame = (now) => {
      const t = (now - start) / 1000;
      const n = count;
      const p = pointer.current;
      impulses.current = impulses.current.filter((im) => now - im.at < 1400);
      for (let i = 0; i < n; i++) {
        const b = bars.current[i];
        if (!b) continue;
        const u = i / (n - 1);
        // calm idle wave: two slow sines + an envelope so edges stay quiet
        const env = Math.sin(Math.PI * u) ** 0.8;
        let h = 0.16 + env * (0.32 + 0.22 * Math.sin(u * 9 + t * 1.3) * Math.sin(u * 3.7 - t * 0.7));
        if (reduce) h = 0.16 + env * 0.3 * Math.abs(Math.sin(u * 9));
        if (p.x >= 0) {
          const d = (u - p.x) * 10;
          h += Math.exp(-d * d) * (p.active ? 0.55 : 0.35);
        }
        for (const im of impulses.current) {
          const age = (now - im.at) / 1000;
          const ring = (u - im.x) * 10;
          const spread = Math.exp(-((Math.abs(ring) - age * 14) ** 2) / 2);
          h += spread * 0.5 * Math.exp(-age * 2.2);
        }
        h = Math.max(0.06, Math.min(1, h));
        b.style.transform = `scaleY(${h.toFixed(3)})`;
        b.classList.toggle('hot', h > 0.72);
      }
      if (!reduce || p.x >= 0 || impulses.current.length) raf = requestAnimationFrame(frame);
      else raf = setTimeout(() => (raf = requestAnimationFrame(frame)), 200);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(raf);
    };
  }, [count]);

  const posFrom = (e) => {
    const r = wrap.current.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  };
  const sing = (x) => {
    const idx = Math.round(x * (NOTES.length - 1));
    if (idx === lastNote.current) return;
    lastNote.current = idx;
    playNote(NOTES[idx]);
    impulses.current.push({ x, at: performance.now() });
    if (!played) setPlayed(true);
  };

  return (
    <div className="wave-block">
      <div className="wave-top">
        <span className="wave-rec"><i aria-hidden="true" /> <strong>Studio</strong> · designer by day, singer always</span>
        <span>Raleigh, NC · <LocalTime timeZone="America/New_York" /></span>
      </div>
      <div
        ref={wrap}
        className="wave"
        role="button"
        tabIndex={0}
        aria-label="Interactive sound wave. Click or drag to play notes."
        onPointerMove={(e) => {
          pointer.current.x = posFrom(e);
          if (pointer.current.active) sing(pointer.current.x);
        }}
        onPointerLeave={() => {
          pointer.current = { x: -1, active: false };
          lastNote.current = -1;
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          pointer.current = { x: posFrom(e), active: true };
          lastNote.current = -1;
          sing(pointer.current.x);
        }}
        onPointerUp={() => {
          pointer.current.active = false;
          lastNote.current = -1;
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            lastNote.current = -1;
            sing(Math.random());
          }
        }}
      >
        {Array.from({ length: count }).map((_, i) => (
          <span key={i} ref={(el) => (bars.current[i] = el)} className="wave-bar" />
        ))}
      </div>
      <div className="wave-caption" aria-live="polite">
        <span>{played ? 'You found my other hobby. I sing too.' : 'Click or drag across the wave. It sings back.'}</span>
      </div>
    </div>
  );
}
