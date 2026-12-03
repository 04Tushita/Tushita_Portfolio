import React, { useEffect, useRef, useState } from 'react';
import { profile, experience, toolkit, photos, askMe } from '../data/profile';
import { Arrow, Reveal } from '../components/ui';

function Carousel() {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  const go = (dir) => {
    const el = track.current;
    const items = el.children;
    const next = Math.max(0, Math.min(items.length - 1, index + dir));
    items[next].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  useEffect(() => {
    const el = track.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setIndex(Number(e.target.dataset.i));
        });
      },
      { root: el, threshold: 0.6 }
    );
    Array.from(el.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className="carousel">
      <div
        className="carousel-track"
        ref={track}
        tabIndex={0}
        aria-label="Photo carousel"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        }}
      >
        {photos.map((p, i) => (
          <figure key={p.caption} className={`polaroid ${i === index ? 'is-active' : ''}`} data-i={i} style={{ '--tilt': `${[-3, 2, -1.5, 3, -2.5, 1.5][i % 6]}deg` }}>
            {p.src ? (
              <img src={p.src} alt={p.caption} loading="lazy" />
            ) : (
              <div className={`photo-ph ph-tone-${i % 4}`} role="img" aria-label={`Photo placeholder: ${p.caption}`}>
                <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
                  <rect x="6" y="12" width="36" height="26" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  <circle cx="24" cy="25" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  <path d="M17 12l3-5h8l3 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
                </svg>
                <span>Your photo here</span>
              </div>
            )}
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel-controls">
        <button className="round-btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous photo"><Arrow dir="left" size={16} /></button>
        <div className="dots" aria-hidden="true">
          {photos.map((p, i) => <span key={p.caption} className={i === index ? 'on' : ''} />)}
        </div>
        <button className="round-btn" onClick={() => go(1)} disabled={index === photos.length - 1} aria-label="Next photo"><Arrow dir="right" size={16} /></button>
      </div>
    </div>
  );
}

function FlipCard({ q, a, i }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button className={`flip ${flipped ? 'is-flipped' : ''} flip-tone-${i % 3}`} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
      <span className="flip-inner">
        <span className="flip-face flip-front">
          <span className="flip-q">{q}</span>
          <span className="flip-hint">Tap to find out</span>
        </span>
        <span className="flip-face flip-back">
          <span className="flip-a">{a}</span>
          <span className="flip-hint">Tap to flip back</span>
        </span>
      </span>
    </button>
  );
}

export default function About() {
  return (
    <div className="about">
      <section className="container about-hero">
        <Reveal className="kicker">About me</Reveal>
        <Reveal as="h1" className="about-title" delay={80}>
          Engineer by training, designer by <em>heart</em>, singer always.
        </Reveal>
        <div className="about-intro">
          <Reveal as="p" className="lead" delay={160}>
            I’m Tushita, an experience designer in Raleigh, North Carolina. I started out writing software,
            and I kept noticing how often the people using it got forgotten along the way.
          </Reveal>
          <Reveal as="p" delay={220}>
            That pulled me to design. Today I’m pursuing my Master’s in Graphic &amp; Experience Design at
            NC State, designing tools for complex, high-stakes work and asking how AI can support people’s
            judgement instead of replacing it.
          </Reveal>
        </div>
      </section>

      <Reveal as="section" className="carousel-wrap" aria-label="Photos">
        <Carousel />
      </Reveal>

      <section className="container about-section">
        <div className="section-head">
          <Reveal className="kicker">Get to know me</Reveal>
          <Reveal as="h2" className="h2" delay={80}>A few things people usually ask.</Reveal>
        </div>
        <div className="flips">
          {askMe.map((c, i) => (
            <Reveal key={c.q} delay={(i % 3) * 90}>
              <FlipCard {...c} i={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container about-section about-cols">
        <Reveal>
          <h2 className="h3">Experience &amp; education</h2>
          <ul className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <span className="t-period">{e.period}</span>
                <span className="t-title">{e.title}</span>
                <span className="t-org">{e.org}</span>
              </li>
            ))}
          </ul>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-dark resume-btn">
            View full resume <Arrow />
          </a>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="h3">Toolkit</h2>
          <div className="toolkit">
            {Object.entries(toolkit).map(([group, items]) => (
              <div key={group}>
                <span className="tk-group">{group}</span>
                <ul className="tags">
                  {items.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
