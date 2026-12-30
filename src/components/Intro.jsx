import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Logo, { NODES } from './Logo';

/* Opening intro on the home page. Silk ribbons flow across deep maroon, pinch and twist around the logo,
   which assembles itself; the full name rises in letter by letter. Then the maroon parts onto the home page,
   the logo glides into the nav and the name settles into the hero heading.
   Plays once per visit (per tab), only when the site is opened on the home page. */
const KEY = 'tk-intro-seen';
function shouldPlay() {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/' && !window.__introAlways) return false;
  if (window.location.hash) return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.__introAlways) return true;
  try { if (sessionStorage.getItem(KEY)) return false; sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked: still play */ }
  return true;
}
// Silk ribbons: each sweeps across as a wave, ripples, is pinched in the middle, then twists through the centre.
const RIBBONS = [
  { y: 250, a: 150, w: 26, c: ['#8e3446', '#b45a6a'] },
  { y: 318, a: -125, w: 4, c: ['#c9a25a', '#f3d48a'] },
  { y: 380, a: 135, w: 18, c: ['#a84a5c', '#f2b8c0'] },
  { y: 520, a: -140, w: 22, c: ['#c06a79', '#fbe3e1'] },
  { y: 585, a: 120, w: 10, c: ['#8e3446', '#d9828e'] },
  { y: 655, a: -150, w: 28, c: ['#7b2d3b', '#a84a5c'] },
].map((r, i) => ({ ...r, i }));
const wave = ({ y, a }, k) => `M-200 ${y} C200 ${y - a * k} 480 ${y + a * k} 720 ${y} S1240 ${y + a * k} 1640 ${y}`;
const pinch = ({ y }, f) => { const p = 450 + (y - 450) * f; return `M-200 ${y} C200 ${y} 480 ${p} 720 ${p} S1240 ${y} 1640 ${y}`; };
const twist = ({ y }, f) => { const p = 450 + (y - 450) * f; const q = 900 - y; return `M-200 ${y} C200 ${y} 480 ${p} 720 ${p} S1240 ${q} 1640 ${q}`; };
const shapes = (r) => [wave(r, 1), wave(r, -1), pinch(r, 0.1), twist(r, -0.12)];
const EDGE = 'C1240 520 960 380 720 450 S200 520 -200 450';
const SHEET_TOP = `M-200 -400 H1640 V450 ${EDGE} Z`;
const SHEET_BOTTOM = `M-200 1300 H1640 V450 ${EDGE} Z`;
// where each logo piece flies in from: [x, y, rotate]
const FROM = [[-26, -30, -40], [0, 34, 0], [30, -26, 50], [36, 18, 30], [-34, 20, -30]];
const NAME = 'Tushita Kaul';
// the five logo pieces as polygons, and where each goes to spell "hi!" (same number of points, so they morph)
const poly = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}Z`;
const TK = [
  [[3, 8], [15.5, 8], [28, 8], [28, 15.2], [19.2, 15.2], [19.2, 31], [19.2, 47], [11.8, 47], [11.8, 31], [11.8, 15.2], [7.4, 15.2], [3, 15.2]], // T
  [[31.5, 8], [38.9, 8], [38.9, 47], [31.5, 47]], // stem
  [[38.9, 27.6], [52, 8], [61.2, 8], [45.4, 31.4]], // K arm
  [[40.2, 25.4], [45.4, 20], [63, 47], [53.6, 47]], // pink K leg
  [[23.6, 15.2], [29.2, 15.2], [18.6, 47], [13.2, 47]], // pink slash
];
const HI = [
  [[7, 5], [14.4, 5], [14.4, 21.5], [18.5, 19.2], [24.6, 18.8], [30, 23.2], [22.6, 27.6], [20.4, 26.2], [17, 27], [14.4, 30], [14.4, 47], [7, 47]], // h stem and round shoulder
  [[22.6, 25.5], [30, 23.2], [30, 47], [22.6, 47]], // h leg
  [[40.7, 14.4], [41.1, 14.8], [40.7, 15.2], [40.3, 14.8]], // shrinks away: a flower blooms as the i's dot
  [[37, 24], [44.4, 23], [44.4, 47], [37, 47]], // i stem
  [[52.6, 5], [60.2, 6], [57, 34], [53.3, 33.6]], // ! stroke, leaning
];
const PIECES = TK.map((t, i) => ({ tk: poly(t), hi: poly(HI[i]), pink: i > 2 }));
const HI_AT = 2.6; // seconds: when TK turns into hi!
const hiMorph = (pc) => (
  <animate attributeName="d" begin="indefinite" data-at={HI_AT} dur="1.75s" fill="freeze" values={[pc.tk, pc.hi, pc.hi, pc.tk].join(';')}
    keyTimes="0;0.3;0.72;1" calcMode="spline" keySplines="0.6 0 0.2 1;0 0 1 1;0.6 0 0.2 1" />
);


export default function Intro() {
  const [on, setOn] = useState(shouldPlay);
  const [phase, setPhase] = useState('build');
  const mark = useRef(null);
  const name = useRef(null);
  const box = useRef(null);
  const root = document.documentElement;

  useLayoutEffect(() => {
    if (!on) return undefined;
    root.classList.add('intro-on', 'intro-hold');
    return () => root.classList.remove('intro-on', 'intro-hold');
  }, [on]);

  useEffect(() => {
    if (!on) return undefined;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      root.classList.remove('intro-on', 'intro-hold');
      setOn(false);
    };
    // move an element so its box lands on a target box (scaled from its top-left corner)
    const land = (el, target, s) => {
      const a = el.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const k = a.width / el.offsetWidth || 1;
      el.style.transform = `translate(${(b.left - a.left) / k}px, ${(b.top - a.top) / k}px) scale(${s ?? b.width / a.width})`;
    };
    const fly = () => {
      root.classList.remove('intro-on');
      const logo = document.querySelector('.nav-id .tk-logo');
      if (mark.current && logo) land(mark.current, logo);
      const hero = document.querySelector('.hero-name');
      if (name.current && hero) {
        const s = parseFloat(getComputedStyle(hero).fontSize) / parseFloat(getComputedStyle(name.current).fontSize);
        land(name.current, hero, s);
      }
      setPhase('fly');
      later(finish, 1300);
    };
    box.current?.querySelectorAll('animate').forEach((a) => { try { a.beginElementAt(parseFloat(a.dataset.at || 0)); } catch { /* no SMIL */ } });
    later(fly, 4550);
    const skip = () => {
      timers.forEach(clearTimeout);
      root.classList.remove('intro-on');
      setPhase('skip');
      later(finish, 320);
    };
    const opts = { once: true, passive: true };
    const evs = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    evs.forEach((t) => window.addEventListener(t, skip, opts));
    return () => {
      timers.forEach(clearTimeout);
      evs.forEach((t) => window.removeEventListener(t, skip));
    };
  }, [on]);

  if (!on) return null;
  const ribbon = (r) => (
    <path key={r.i} className="tki-ribbon" pathLength="1" stroke={`url(#tkiR${r.i})`} strokeWidth={r.w} style={{ '--d': `${r.i * 0.07}s` }} d={wave(r, 1)}>
      <animate attributeName="d" begin="indefinite" dur="2.1s" fill="freeze" keyTimes="0;0.38;0.72;1" calcMode="spline"
        keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1" values={shapes(r).join(';')} />
    </path>
  );
  return (
    <div className={`tki is-${phase}`} aria-hidden="true" ref={box}>
      <svg className="tki-silk" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          {RIBBONS.map((r) => (
            <linearGradient key={r.i} id={`tkiR${r.i}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={r.c[0]} stopOpacity="0.2" /><stop offset="0.45" stopColor={r.c[1]} /><stop offset="1" stopColor={r.c[0]} stopOpacity="0.35" />
            </linearGradient>
          ))}
        </defs>
        {[0, 1].map((half) => (
          <g key={half} className={`tki-half tki-h${half}`}>
            <path className="tki-sheet" d={half ? SHEET_BOTTOM : SHEET_TOP} />
            {RIBBONS.filter((r) => (r.y < 450) === !half).map(ribbon)}
          </g>
        ))}
      </svg>
      <div className="tki-mid">
        <div className="tki-mark" ref={mark}>
          <svg className="tk-logo tki-draw" viewBox="0 0 68 56">
            <defs>
              <linearGradient id="tkiCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6f0" /><stop offset="1" stopColor="#efdcd2" /></linearGradient>
              <linearGradient id="tkiPink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6c4c9" /><stop offset="1" stopColor="#d9828e" /></linearGradient>
              <linearGradient id="tkiSheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
              <clipPath id="tkiClip">{PIECES.map((pc) => <path key={pc.tk} d={pc.tk}>{hiMorph(pc)}</path>)}</clipPath>
            </defs>
            <g className="tki-ext">
              {[2.8, 2.1, 1.4, 0.7].map((o) => (
                <g key={o} style={{ '--o': `${o}px` }}>
                  {PIECES.map((pc) => <path key={pc.tk} d={pc.tk} fill={pc.pink ? '#8c3a49' : '#2e0d15'}>{hiMorph(pc)}</path>)}
                </g>
              ))}
            </g>
            <g className="tki-line">{PIECES.map((pc) => <path key={pc.tk} d={pc.tk} pathLength="1" />)}</g>
            <g className="tki-fill">
              {PIECES.map((pc, i) => (
                <path key={pc.tk} d={pc.tk} fill={pc.pink ? 'url(#tkiPink)' : 'url(#tkiCream)'}
                  style={{ '--sx': `${FROM[i][0]}px`, '--sy': `${FROM[i][1]}px`, '--sr': `${FROM[i][2]}deg`, '--sd': `${1.5 + i * 0.09}s` }}>{hiMorph(pc)}</path>
              ))}
            </g>
            <g clipPath="url(#tkiClip)"><rect className="tki-sheen" x="-30" y="0" width="24" height="56" fill="url(#tkiSheen)" /></g>
            <g transform="translate(40.7 14.6)"><g className="tki-bloom">
              {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-3.1" rx="2.3" ry="3.3" fill="#f0cf7a" transform={`rotate(${r})`} />)}
              <circle r="1.7" fill="#7b2d3b" />
            </g></g>
            <g transform="translate(55 42.4)"><path className="tki-twinkle" d="M0-5.2C.6-1.2 1.2-.6 5.2 0 1.2.6.6 1.2 0 5.2-.6 1.2-1.2.6-5.2 0-1.2-.6-.6-1.2 0-5.2z" fill="#f3d48a" /></g>
            <g className="tki-dots">
              {NODES.map(([x, y], i) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" style={{ '--dd': `${2.3 + i * 0.05}s` }}>
                  {false ? <></> : <animate attributeName="r" begin="indefinite" data-at={HI_AT} dur="1.75s" fill="freeze" values="1.1;0;0;1.1" keyTimes="0;0.2;0.85;1" />}
                </circle>
              ))}
            </g>
          </svg>
          <Logo size={150} className="tki-real" />
        </div>
        <div className="tki-namebox">
          <p className="tki-name" ref={name}>
            {[...NAME].map((ch, i) => <span key={i} style={{ '--k': i }}>{ch === ' ' ? '\u00a0' : ch}</span>)}
          </p>
        </div>
      </div>
    </div>
  );
}
