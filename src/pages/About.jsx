import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, path, twoSides, workingWithMe, process, photos, experience, toolkit } from '../data/profile';
import { openBadge } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* ───────── photo carousel in arched frames ───────── */
function Carousel() {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  // the active photo is whichever frame sits closest to the middle of the strip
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
    const items = el.children;
    const next = Math.max(0, Math.min(items.length - 1, index + dir));
    const c = items[next];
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
    <div className="carousel">
      <div
        className="carousel-track"
        ref={track}
        tabIndex={0}
        aria-label="Photos of me. Use the arrow keys to move."
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        }}
      >
        {photos.map((p, i) => (
          <figure key={p.caption} className={`frame ${i === index ? 'is-active' : ''} ${i % 2 ? 'low' : ''}`} data-i={i}>
            <div className={`frame-img f-${i % 4}`}>
              {p.src ? <img src={asset(p.src)} alt={p.caption} loading="lazy" /> : (
                <span className="frame-ph" role="img" aria-label={`Photo to come: ${p.caption}`}>
                  <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx="24" cy="25" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M17 12l3-5h8l3 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></svg>
                  Photo coming soon
                </span>
              )}
            </div>
            <figcaption>{p.caption}</figcaption>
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
        <div className="side side-des" aria-hidden="false">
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
        {open === path.length - 1 && <button className="btn btn-dark" onClick={openBadge}>Grab my badge <Arrow /></button>}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="about">
      <section className="wrap about-hero">
        <div className="about-hero-text">
          <Reveal className="eyebrow">About me</Reveal>
          <Reveal as="h1" className="about-title" delay={60}>Hi, I’m <span className="s">Tushita</span>.</Reveal>
          <Reveal as="p" className="about-lead" delay={120}>
            Engineer turned designer, based in Raleigh. I care about the people at the other end of the screen.
          </Reveal>
          <Reveal className="about-copy" delay={180}>
            <p>I studied computer science and spent my first job as a software engineer at Tech Mahindra. I was good at building things. I just kept noticing that nobody had asked the people using them what they actually needed.</p>
            <p>So I switched to design. At NC State I’ve designed for intelligence analysts, software developers, museum visitors and students, and I’ve learned that the best ideas almost always come from watching people work.</p>
            <p>Outside the studio I’m a teaching assistant, I used to run our program’s social media, and I sing whenever I get the chance.</p>
          </Reveal>
        </div>
        <Reveal className="about-portrait" delay={150}>
          <div className="arch-photo big"><span>Photo coming soon</span></div>
          <span className="arch-tag a">Raleigh, NC</span>
          <span className="arch-tag b">{profile.availability}</span>
        </Reveal>
      </section>

      <Reveal as="section" className="carousel-wrap" aria-label="Photos">
        <Carousel />
      </Reveal>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">Two sides</span>
          <h2 className="h2">I think like an engineer and <span className="s">design like a designer</span>.</h2>
        </Reveal>
        <Reveal><TwoSides /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">How I got here</span>
          <h2 className="h2">From writing the code to <span className="s">designing what it does</span>.</h2>
        </Reveal>
        <Reveal><Path /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">Working with me</span>
          <h2 className="h2">What my teammates <span className="s">get</span>.</h2>
        </Reveal>
        <div className="wwm">
          {workingWithMe.map((w, i) => (
            <Reveal key={w.title} className="wwm-item" delay={i * 80}>
              <span className="wwm-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">How I work</span>
          <h2 className="h2">Listen. Make sense. <span className="s">Make it.</span> Test.</h2>
        </Reveal>
        <ol className="steps">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} className="step" delay={i * 90}>
              <span className="step-dot">{i + 1}</span>
              <h3>{p.step}</h3>
              <p>{p.text}</p>
              {p.proof.to ? (
                <Link to={p.proof.to} className="step-proof">{p.proof.label} <Arrow /></Link>
              ) : (
                <a href={asset(p.proof.href)} className="step-proof">{p.proof.label} <Arrow /></a>
              )}
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap sec cols">
        <Reveal>
          <span className="eyebrow">Experience &amp; education</span>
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
          <span className="eyebrow">Toolkit</span>
          <div className="toolkit">
            {Object.entries(toolkit).map(([g, items]) => (
              <div key={g}>
                <h3>{g}</h3>
                <ul className="chips">{items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="offscreen">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18V5l11-2v13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.6" /><circle cx="17" cy="16" r="3" stroke="currentColor" strokeWidth="1.6" /></svg>
            <p><b>Off-screen</b> I sing. It’s how I reset after a long studio day.</p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
