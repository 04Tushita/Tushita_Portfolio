import React, { useEffect, useRef, useState } from 'react';
import { profile, path, twoSides, photos, experience, toolkit, littleThings } from '../data/profile';
import { openBadge } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* ───────── polaroids: a little strip of photos ───────── */
function Polaroids() {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const sync = () => {
    const el = track.current;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, dist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    setIndex(best);
  };
  const go = (dir) => {
    const el = track.current;
    const next = Math.max(0, Math.min(el.children.length - 1, index + dir));
    const c = el.children[next];
    el.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - el.clientWidth / 2, behavior: 'smooth' });
    setIndex(next);
  };
  useEffect(() => {
    const el = track.current;
    let t;
    const on = () => { clearTimeout(t); t = setTimeout(sync, 90); };
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="polas">
      <div className="pola-track" ref={track} tabIndex={0} aria-label="Photos of me. Use the arrow keys to move."
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        }}>
        {photos.map((p, i) => (
          <figure key={p.caption} aria-label={p.caption} className={`pola ${i === index ? 'on' : ''}`} style={{ '--r': `${[-3, 2, -1.5, 3, -2.5, 1.5][i % 6]}deg` }}>
            <span className="pola-tape" aria-hidden="true" />
            <div className={`pola-img f-${i % 4}`}>
              {p.src ? <img src={asset(p.src)} alt={p.caption} loading="lazy" /> : (
                <span className="frame-ph" role="img" aria-label={`Photo to come: ${p.caption}`}>
                  <svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx="24" cy="25" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M17 12l3-5h8l3 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></svg>
                  photo soon
                </span>
              )}
            </div>
          </figure>
        ))}
      </div>
      <div className="carousel-controls">
        <button className="round-btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous photo"><Arrow dir="left" /></button>
        <div className="dots" aria-hidden="true">{photos.map((p, i) => <span key={p.caption} className={i === index ? 'on' : ''} />)}</div>
        <button className="round-btn" onClick={() => go(1)} disabled={index === photos.length - 1} aria-label="Next photo"><Arrow /></button>
      </div>
    </div>
  );
}

/* ───────── little things: cards that flip ───────── */
function LittleThings() {
  const [open, setOpen] = useState(-1);
  return (
    <ul className="things">
      {littleThings.map((t, i) => (
        <Reveal as="li" key={t.front} delay={(i % 3) * 80}>
          <button className={`thing c${i % 5} ${open === i ? 'flipped' : ''}`} onClick={() => setOpen(open === i ? -1 : i)} aria-pressed={open === i}>
            <span className="thing-face thing-front" aria-hidden={open === i}>
              <span className="thing-ic" aria-hidden="true">{t.icon}</span>
              <b>{t.front}</b>
              <span className="thing-tap">tap to flip ↻</span>
            </span>
            <span className="thing-face thing-back" aria-hidden={open !== i}>{t.back}</span>
          </button>
        </Reveal>
      ))}
    </ul>
  );
}

/* ───────── engineer / designer: drag the divider ───────── */
function TwoSides() {
  const box = useRef(null);
  const [x, setX] = useState(50);
  const dragging = useRef(false);
  const setFrom = (clientX) => {
    const r = box.current.getBoundingClientRect();
    setX(Math.max(6, Math.min(94, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div className="sides-wrap">
      <div
        className="sides"
        ref={box}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); setFrom(e.clientX); }}
        onPointerMove={(e) => dragging.current && setFrom(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        style={{ '--x': `${x}%` }}
      >
        <div className="side side-eng">
          <span className="side-label">{'<'}The engineer{' />'}</span>
          <ul>{twoSides.engineer.map((t) => <li key={t}><span className="c-pun">{'//'}</span> {t}</li>)}</ul>
        </div>
        <div className="side side-des">
          <span className="side-label">The designer</span>
          <ul>{twoSides.designer.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="sides-handle" role="slider" tabIndex={0} aria-label="Move between the engineer and the designer" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setX((v) => Math.max(6, v - 6));
            if (e.key === 'ArrowRight') setX((v) => Math.min(94, v + 6));
          }}
        >
          <span><Arrow dir="left" size={12} /><Arrow size={12} /></span>
        </div>
      </div>
      <p className="hint sides-note">↔ Drag the handle. Same person, two ways of thinking.</p>
    </div>
  );
}

/* ───────── the path from code to design ───────── */
function Path() {
  const [open, setOpen] = useState(2);
  return (
    <div className="path">
      <ol className="path-line" role="tablist" aria-label="How I got here">
        {path.map((p, i) => (
          <li key={p.title}>
            <button role="tab" aria-selected={open === i} className={`stop ${open === i ? 'on' : ''} ${i === path.length - 1 ? 'next' : ''}`} onClick={() => setOpen(i)}>
              <span className="stop-dot" />
              <span className="stop-when">{p.when}</span>
              <span className="stop-where">{p.where}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="path-card" key={open} role="tabpanel">
        <span className="eyebrow">{path[open].when}</span>
        <h3>{path[open].title}</h3>
        <p>{path[open].note}</p>
        {open === path.length - 1 && <button className="btn btn-dark" onClick={openBadge}>Open my note <Arrow /></button>}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="about">
      <section className="wrap about-hero">
        <div className="about-hero-text">
          <Reveal as="p" className="scribble">hey there!</Reveal>
          <Reveal as="h1" className="about-title" delay={60}>I’m <span className="s">Tushita</span>.</Reveal>
          <Reveal as="p" className="about-lead" delay={120}>
            Engineer turned designer, now studying design at NC State.
          </Reveal>
          <Reveal as="p" className="about-short" delay={180}>
            I spent my first job writing code at Tech Mahindra, then moved across the world to study design at NC State.
            Now I design for the people at the other end of the screen, and I still love a good bug hunt.
          </Reveal>
        </div>
        <Reveal className="about-portrait" delay={150}>
          <div className="arch-photo big"><span>Photo soon</span></div>
          <span className="arch-tag a">MGXD ’27</span>
          <span className="arch-tag b">{profile.availability}</span>
          <span className="arch-doodle" aria-hidden="true">✿</span>
        </Reveal>
      </section>

      <Reveal as="section" className="wrap sec-tight" aria-label="Photos">
        <Polaroids />
      </Reveal>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <p className="scribble">a few</p>
          <h2 className="h2">Little things <span className="s">about me</span></h2>
        </Reveal>
        <LittleThings />
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <p className="scribble">both, really</p>
          <h2 className="h2">The engineer and <span className="s">the designer</span></h2>
        </Reveal>
        <Reveal><TwoSides /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <p className="scribble">so far</p>
          <h2 className="h2">How I <span className="s">got here</span></h2>
        </Reveal>
        <Reveal><Path /></Reveal>
      </section>

      <section className="wrap sec cols">
        <Reveal>
          <h2 className="h3x">Experience</h2>
          <ul className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <span className="t-when">{e.period}</span>
                <span className="t-what"><b>{e.title}</b><i>{e.org}</i></span>
              </li>
            ))}
          </ul>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-dark">Full resume <Arrow dir="up-right" /></a>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="h3x">Toolkit</h2>
          <div className="toolkit">
            {Object.entries(toolkit).map(([g, items]) => (
              <div key={g}>
                <h3>{g}</h3>
                <ul className="chips">{items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Reveal as="p" className="wrap made-by">
        <span className="scribble">p.s.</span> I designed and built this site myself, from the first sketch to the last line of code.
      </Reveal>
    </div>
  );
}
