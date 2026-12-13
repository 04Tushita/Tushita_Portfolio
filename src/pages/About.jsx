import React, { useEffect, useRef, useState } from 'react';
import { profile, experience, toolkit } from '../data/profile';
import { openBadge } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';
import { Featured } from './Home';
import { Motif, MOTIFS } from '../components/Motif';

const LOGOS = { 'NC State University': 'logos/nc-state.png', 'Tech Mahindra': 'logos/tech-mahindra.png' };

const reduce = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* Photos for the wheel. Alt text says what is in each picture. */
const SNAPS = [
  { src: 'about/specsight-demo.webp', alt: 'Tushita walking a visitor through her SpecSight prototype at a showcase' },
  { src: 'about/affinity.webp', alt: 'Tushita sorting research notes on a table with a classmate' },
  { src: 'about/lights.webp', alt: 'Tushita in front of a tall Christmas tree covered in lights and red ornaments' },
  { src: 'about/presenting.webp', alt: 'Tushita presenting her project to a group of visitors by the windows' },
  { src: 'about/podium.webp', alt: 'Tushita presenting at a podium with her team' },
  { src: 'about/explore.webp', alt: 'Tushita peeking through the round O of the Exploratorium sign' },
  { src: 'about/exhibit-demo.webp', alt: 'Tushita demonstrating an interactive exhibit at a museum event' },
  { src: 'about/museum-talk.webp', alt: 'Tushita talking with a visitor at a museum showcase' },
  { src: 'about/lights.webp', alt: 'Tushita in front of a tall Christmas tree covered in lights and red ornaments' },
  { src: 'about/laptop.webp', alt: 'Tushita typing on her laptop during a class session' },
  { src: 'about/scenario.webp', alt: 'Tushita with her team beside their project screens at a showcase' },
  { src: 'about/explore.webp', alt: 'Tushita peeking through the round O of the Exploratorium sign' },
  { src: 'about/showing.webp', alt: 'Tushita showing a visitor a result on the screen at a showcase' },
];

/* A wheel of photos that turns as you scroll past it. Nothing to click. */
function PhotoWheel() {
  const box = useRef(null);
  const wheel = useRef(null);
  const extra = useRef(0);
  const redraw = useRef(() => {});
  useEffect(() => {
    if (reduce()) return undefined;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = box.current;
        if (!el || !wheel.current) return;
        const r = el.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
        wheel.current.style.setProperty('--turn', `${(0.5 - p) * 70 + extra.current}deg`);
      });
    };
    on();
    redraw.current = on;
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  // Sideways scroll, swipe or drag turns the wheel to bring the other photos round.
  const LIM = 75;
  const nudge = (d) => { extra.current += d; if (wheel.current) wheel.current.style.setProperty('--turn', `${extra.current}deg`); redraw.current(); };
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const onWheel = (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); nudge(-e.deltaX * 0.08); } };
    let x0 = null;
    const down = (e) => { x0 = e.clientX; el.setPointerCapture?.(e.pointerId); el.classList.add('drag'); };
    const move = (e) => { if (x0 === null) return; nudge((e.clientX - x0) * 0.12); x0 = e.clientX; };
    const up = () => { x0 = null; el.classList.remove('drag'); };
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('wheel', onWheel); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, []);
  const RING = Array.from({ length: Math.ceil(27 / SNAPS.length) }, () => SNAPS).flat();
  const n = RING.length;
  const step = 360 / n;
  return (
    <div className="ab-wheel" ref={box}>
      <ul className="ab-ring" ref={wheel} aria-label="Photos of me">
        {RING.map((s, i) => (
          <li key={s.src + i} style={{ '--a': `${(i - (SNAPS.length - 1) / 2) * step}deg`, '--t': `${[-3, 2, -2, 3, -1, 2][i % 6]}deg` }}>
            <img src={asset(s.src)} alt={s.alt} loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Experience as pattern tiles, the same shapes as the home page. Each tile turns now and then. */
const XP_LOOK = [
  { bg: '#7b2d3b', ink: '#fdf8f3', c: ['#f2d4d1', '#7b2d3b'], m: 'flower' },
  { bg: '#f0cf7e', ink: '#3a1d23', c: ['#7b2d3b', '#f0cf7e'], m: 'arch' },
  { bg: '#f2d4d1', ink: '#3a1d23', c: ['#c97b84', '#fdf8f3'], m: 'dots' },
  { bg: '#8fa98f', ink: '#16241c', c: ['#fdf8f3', '#5d7a5f'], m: 'quarter' },
  { bg: '#3a1d23', ink: '#fdf8f3', c: ['#f0cf7e', '#3a1d23'], m: 'star' },
];
function XpTile({ e, k }) {
  const look = XP_LOOK[k % XP_LOOK.length];
  const [turn, setTurn] = useState(0);
  const [m, setM] = useState(look.m);
  useEffect(() => {
    if (reduce()) return undefined;
    const id = setInterval(() => { setTurn((t) => t + 90); }, 3800 + k * 700);
    return () => clearInterval(id);
  }, [k]);
  const spin = () => { setTurn((t) => t + 90); setM((x) => MOTIFS[(MOTIFS.indexOf(x) + 1) % MOTIFS.length]); };
  const logo = LOGOS[e.org];
  const now = /now/i.test(e.period);
  const [from, to] = e.period.split(/\s*–\s*/);
  return (
    <Reveal as="li" className={`xpt-item x${k} ${now ? 'now' : ''}`} delay={k * 70}>
      <div className="xpt-card" style={{ '--bg': look.bg, '--ink': look.ink }} onMouseEnter={spin}>
        <span className="xpt-tile" style={{ transform: `rotate(${turn}deg)` }} aria-hidden="true"><Motif m={m} c={look.c} /></span>
        <span className="xpt-years"><b>{from}</b><i>{now ? 'now' : to}</i></span>
        <b className="xpt-title">{e.title}</b>
        <span className="xpt-org">
          <span className="xpt-logo" aria-hidden="true">{logo ? <img src={asset(logo)} alt="" /> : <em>{e.org.split(' ')[0]}</em>}</span>
          {e.org}
          {now && <span className="xpt-now">Now</span>}
        </span>
      </div>
    </Reveal>
  );
}

export default function About() {
  return (
    <div className="about ab2">
      <section className="wrap ab2-hero">
        <div className="ab2-text">
          <Reveal as="p" className="eyebrow">About me</Reveal>
          <Reveal as="h1" className="ab2-title" delay={60}>I’m <span className="s">Tushita</span></Reveal>
          <Reveal as="p" className="ab2-body big" delay={120}>
            A product and UX designer currently pursuing my Master’s in Graphic &amp; Experience Design at NC State University.
          </Reveal>
          <Reveal className="ab2-notes" delay={170}>
            <p>My work so far has ranged from AI tools for intelligence analysts and software developers to an interactive butterfly exhibit experience. What keeps me interested is the opportunity to ask questions, experiment with ideas and turn them into something meaningful.</p>
            <p>I’m looking for my first full-time product design role, on a team that cares about research, craft and accessibility, and where I can keep learning.</p>
          </Reveal>
          <Reveal className="ab2-music" delay={220}>
            <span className="ab2-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            <p>Outside of design, music is a big part of my life, and I sing whenever I get the chance.</p>
            <span className="ab2-notesym" aria-hidden="true">♪</span>
          </Reveal>
        </div>
        <Reveal className="ab2-photo" delay={120}>
          <img src={asset('about/autumn.webp')} alt="Tushita leaning on a wooden railing among autumn trees, smiling" />
          <span className="ab2-tag">MGXD ’27 · NC State</span>
        </Reveal>
      </section>


      <section className="wrap ab2-xp" aria-labelledby="xp-h">
        <h2 id="xp-h" className="ab2-h">Where I’ve been</h2>
        <ol className="xpt">
          {experience.map((e, k) => <XpTile key={e.title} e={e} k={k} />)}
        </ol>
      </section>

      <Featured />

      <section className="ab2-snaps" aria-labelledby="snaps-h">
        <div className="wrap">
          <h2 id="snaps-h" className="ab2-h">Off the clock</h2>
        </div>
        <PhotoWheel />
      </section>
    </div>
  );
}
