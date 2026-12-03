import React, { useEffect, useRef, useState } from 'react';

// A tiny original music-box tune (C major pentatonic). [frequency, beats]
const C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, A5 = 880, C6 = 1046.5;
const MELODY = [
  [C5, 1], [E5, 1], [G5, 1], [E5, 1], [A5, 2], [G5, 2],
  [E5, 1], [G5, 1], [C6, 1], [A5, 1], [G5, 2], [E5, 2],
  [D5, 1], [E5, 1], [G5, 1], [E5, 1], [D5, 1], [C5, 3],
];
const BEAT = 0.3;

let ctx;
function playTune() {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  const master = ctx.createGain();
  master.gain.value = 0.18;
  master.connect(ctx.destination);
  let t = ctx.currentTime + 0.05;
  MELODY.forEach(([f, beats]) => {
    [[f, 'sine', 1], [f * 2, 'sine', 0.25], [f * 3, 'triangle', 0.06]].forEach(([freq, type, vol]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + beats * BEAT + 0.6);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + beats * BEAT + 0.7);
    });
    t += beats * BEAT;
  });
  return { master, length: MELODY.reduce((s, [, b]) => s + b, 0) * BEAT };
}

const NOTE_PATHS = [
  'M9 3v10.2A3 3 0 1 0 11 16V7h5V3z',
  'M7 4l10-2v11.2A3 3 0 1 0 19 16V2.5L5 5v10.2A3 3 0 1 0 7 18z',
];

export default function RecordPlayer() {
  const [playing, setPlaying] = useState(false);
  const [notes, setNotes] = useState([]);
  const timers = useRef([]);
  const sound = useRef(null);
  const nextId = useRef(0);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (sound.current && ctx) {
      try {
        sound.current.master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      } catch (e) { /* ignore */ }
    }
    sound.current = null;
    setPlaying(false);
  };

  useEffect(() => stop, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const n = { id: nextId.current++, x: 30 + Math.random() * 40, path: NOTE_PATHS[Math.random() > 0.5 ? 1 : 0], tilt: Math.random() * 30 - 15 };
      setNotes((list) => [...list.slice(-8), n]);
    }, 420);
    return () => clearInterval(id);
  }, [playing]);

  const toggle = () => {
    if (playing) return stop();
    setPlaying(true);
    try {
      sound.current = playTune();
      timers.current.push(setTimeout(stop, sound.current.length * 1000 + 600));
    } catch (e) {
      timers.current.push(setTimeout(stop, 6000));
    }
  };

  return (
    <div className={`player ${playing ? 'is-playing' : ''}`}>
      <div className="player-notes" aria-hidden="true">
        {notes.map((n) => (
          <svg key={n.id} className="float-note" style={{ left: `${n.x}%`, '--tilt': `${n.tilt}deg` }} viewBox="0 0 24 24" width="22" height="22">
            <path d={n.path} fill="currentColor" />
          </svg>
        ))}
      </div>

      <button className="player-btn" onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Stop the little tune' : 'Play a little tune'}>
        <svg viewBox="0 0 360 290" className="player-svg" aria-hidden="true">
          <defs>
            <linearGradient id="rp-base" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E9B78E" />
              <stop offset="1" stopColor="#D69A6C" />
            </linearGradient>
            <radialGradient id="rp-shine" cx="0.35" cy="0.3" r="0.7">
              <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* shadow + body */}
          <ellipse cx="180" cy="274" rx="150" ry="10" fill="#2B211C" opacity="0.12" />
          <rect x="18" y="30" width="324" height="236" rx="30" fill="#C98A5E" />
          <rect x="18" y="22" width="324" height="236" rx="30" fill="url(#rp-base)" />
          <rect x="34" y="38" width="292" height="204" rx="20" fill="#F6E6D3" />

          {/* record */}
          <g className="vinyl">
            <circle cx="148" cy="140" r="92" fill="#2B211C" />
            {[84, 76, 68, 60, 52].map((r) => (
              <circle key={r} cx="148" cy="140" r={r} fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="1.2" />
            ))}
            <circle cx="148" cy="140" r="34" fill="#B4533A" />
            <path d="M148 112a28 28 0 0 1 26 18" stroke="#F6E6D3" strokeOpacity="0.5" strokeWidth="3" fill="none" strokeLinecap="round" />
            <text x="148" y="148" textAnchor="middle" fontFamily="Instrument Serif, Georgia, serif" fontStyle="italic" fontSize="24" fill="#FAF6EF">tk</text>
            <circle cx="148" cy="140" r="3.5" fill="#F6E6D3" />
          </g>
          <circle cx="148" cy="140" r="92" fill="url(#rp-shine)" pointerEvents="none" />

          {/* tone arm */}
          <circle cx="290" cy="66" r="18" fill="#E3A06E" />
          <circle cx="290" cy="66" r="8" fill="#94402B" />
          <g className="arm">
            <path d="M290 66 L292 150 L246 196" stroke="#5A4C43" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="232" y="188" width="24" height="14" rx="4" fill="#2B211C" transform="rotate(-42 244 195)" />
          </g>

          {/* knobs + play light */}
          <circle cx="296" cy="214" r="11" fill="#E3A06E" />
          <circle cx="296" cy="214" r="4" fill="#94402B" />
          <circle cx="262" cy="222" r="5" className="led" />
        </svg>
      </button>

      <p className="player-caption">
        {playing ? 'Now playing: a little tune for you' : 'Press play. I sing when I’m not designing.'}
      </p>
    </div>
  );
}
