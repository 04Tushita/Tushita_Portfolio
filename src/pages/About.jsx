import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, path, notes, process, photos, experience, toolkit } from '../data/profile';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* ───────── photo carousel ───────── */
function Carousel() {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const go = (dir) => {
    const items = track.current.children;
    const next = Math.max(0, Math.min(items.length - 1, index + dir));
    items[next].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };
  useEffect(() => {
    const el = track.current;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIndex(Number(e.target.dataset.i))),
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
        aria-label="Photos of me. Use the arrow keys to move."
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        }}
      >
        {photos.map((p, i) => (
          <figure key={p.caption} className={`polaroid ${i === index ? 'is-active' : ''}`} data-i={i} style={{ '--tilt': `${[-3, 2.5, -1.5, 3, -2.5, 1.5][i % 6]}deg` }}>
            {p.src ? (
              <img src={asset(p.src)} alt={p.caption} loading="lazy" />
            ) : (
              <div className={`photo-ph ph-${i % 4}`} role="img" aria-label={`Photo to come: ${p.caption}`}>
                <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx="24" cy="25" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M17 12l3-5h8l3 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></svg>
                <span>Photo coming soon</span>
              </div>
            )}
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

/* ───────── code → design path ───────── */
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
        <span className="eyebrow">{path[open].when} · {path[open].where}</span>
        <h3>{path[open].title}</h3>
        <p>{path[open].note}</p>
        {open === path.length - 1 && (
          <a href={`mailto:${profile.email}`} className="btn btn-accent">Let’s talk <Arrow /></a>
        )}
      </div>
    </div>
  );
}

/* ───────── sticky-note board you can rearrange ───────── */
const START = [[3, 6], [27, 3], [52, 8], [76, 4], [9, 52], [37, 49], [65, 54]];
const rand = () => START.map(() => [2 + Math.random() * 74, 2 + Math.random() * 56]);

function Board() {
  const board = useRef(null);
  const [pos, setPos] = useState(START);
  const [order, setOrder] = useState(notes.map((_, i) => i));
  const drag = useRef(null);

  const down = (i, e) => {
    if (window.matchMedia('(max-width: 720px)').matches) return;
    const r = board.current.getBoundingClientRect();
    drag.current = { i, dx: e.clientX - (r.left + (pos[i][0] / 100) * r.width), dy: e.clientY - (r.top + (pos[i][1] / 100) * r.height) };
    setOrder((o) => [...o.filter((x) => x !== i), i]);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (!drag.current) return;
    const r = board.current.getBoundingClientRect();
    const { i, dx, dy } = drag.current;
    const x = Math.max(0, Math.min(78, ((e.clientX - dx - r.left) / r.width) * 100));
    const y = Math.max(0, Math.min(80, ((e.clientY - dy - r.top) / r.height) * 100));
    setPos((p) => p.map((v, k) => (k === i ? [x, y] : v)));
  };
  const up = () => (drag.current = null);

  return (
    <div className="board-wrap">
      <div className="board" ref={board} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {notes.map((n, i) => (
          <div
            key={n.text}
            className={`sticky note ${n.color}`}
            style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%`, zIndex: order.indexOf(i) + 1, '--r': `${[-4, 3, -2, 4, -3, 2, -1][i]}deg` }}
            onPointerDown={(e) => down(i, e)}
          >
            {n.text}
          </div>
        ))}
      </div>
      <div className="board-foot">
        <span className="scribble">go on, move them around</span>
        <button className="btn btn-ghost sm" onClick={() => setPos(rand())}>Shuffle the board</button>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="about">
      <section className="wrap about-hero">
        <Reveal className="eyebrow">About me</Reveal>
        <Reveal as="h1" className="about-title" delay={60}>
          Hi, I’m Tushita. <span className="hl">Engineer</span> by training, designer by choice.
        </Reveal>
        <div className="about-intro">
          <Reveal as="p" className="lede big" delay={120}>
            I spent my first job writing software and kept noticing the same thing: the people using it were
            usually the last ones anyone thought about. So I switched sides.
          </Reveal>
          <Reveal as="p" className="lede" delay={180}>
            Now I’m doing my Master’s in Graphic &amp; Experience Design at NC State, where I research how people
            work, design for high-stakes tools, and keep asking how AI can support people’s judgement instead
            of replacing it. When I’m not designing, I’m probably singing.
          </Reveal>
        </div>
      </section>

      <Reveal as="section" className="carousel-wrap" aria-label="Photos">
        <Carousel />
      </Reveal>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">How I got here</span>
          <h2 className="h2">From writing the code to designing what it does.</h2>
        </Reveal>
        <Reveal><Path /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">Over coffee</span>
          <h2 className="h2">Things you’d learn about me in the first ten minutes.</h2>
        </Reveal>
        <Reveal><Board /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <span className="eyebrow">How I work</span>
          <h2 className="h2">Listen first. Make sense of it. Then make it.</h2>
        </Reveal>
        <div className="process">
          {process.map((p, i) => (
            <Reveal key={p.step} className="proc" delay={i * 90}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.step}</h3>
              <p>{p.text}</p>
              <span className="proc-tools">{p.tools}</span>
              <Link to={p.proof.to} className="proc-proof">{p.proof.label} <Arrow /></Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap sec cols">
        <Reveal>
          <span className="eyebrow">Experience & education</span>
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
        </Reveal>
      </section>
    </div>
  );
}
