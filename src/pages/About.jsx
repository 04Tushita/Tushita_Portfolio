import React, { useEffect, useRef, useState } from 'react';
import { profile, path, twoSides, photos, experience, toolkit, littleThings } from '../data/profile';
import { openBadge } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

const reduce = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const TRACK_MS = 6500;

/* Roles that happened inside a stop of the path ride along with it, like a "feat." credit on a song. */
const feats = (p) => experience
  .filter((e) => e.org.includes(p.where) && e.title !== p.title)
  .map((e) => e.title);

/* Little things that the tracklist does not already say. */
const NOT_IN_TRACKS = ['Moved across the world', 'Always singing'];

/* ───────── the record: sleeve with my photo, a vinyl that slides out and spins ───────── */
function Record({ spinning, side, onFlip }) {
  const lines = side === 'A' ? twoSides.engineer : twoSides.designer;
  return (
    <div className={`ab-rec ${spinning ? 'spin' : ''} side-${side}`}>
      <div className="ab-deck">
        <div className="ab-vinyl" aria-hidden="true">
          <div className="ab-label" key={side}>
            <b>tk</b>
            <small>{side === 'A' ? 'Side A' : 'Side B'}</small>
          </div>
        </div>
        <div className="ab-sleeve">
          <div className="arch-photo big"><span>Photo soon</span></div>
          <span className="ab-sticker">MGXD ’27</span>
        </div>
      </div>
      <div className="ab-sides">
        <div className="ab-side-head">
          <p className="ab-side-name">
            <span className="ab-k">Side {side}</span>
            {side === 'A' ? <>{'<'}The engineer{' />'}</> : 'The designer'}
          </p>
          <button className="ab-flip" onClick={onFlip} aria-label={`Flip the record to side ${side === 'A' ? 'B, the designer' : 'A, the engineer'}`}>
            <span aria-hidden="true">↻</span> Flip to side {side === 'A' ? 'B' : 'A'}
          </button>
        </div>
        <ol className="ab-side-list" key={side} aria-live="polite">
          {lines.map((t, i) => <li key={t} style={{ '--d': `${i * 70}ms` }}><span>{side}{i + 1}</span>{t}</li>)}
        </ol>
      </div>
    </div>
  );
}

/* ───────── the tracklist: how I got here, one stop per track ───────── */
function Tracklist({ playing, setPlaying }) {
  const [auto, setAuto] = useState(false);
  const [t0, setT0] = useState(0);
  const box = useRef(null);
  const seen = useRef(false);
  // the first time the list is on screen, it starts playing from the top
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen.current) { seen.current = true; if (!reduce()) { setAuto(true); setPlaying(0); } }
    }, { threshold: 0.5 });
    io.observe(box.current);
    return () => io.disconnect();
  }, [setPlaying]);
  useEffect(() => { setT0(performance.now()); }, [playing]);
  useEffect(() => {
    if (!auto || playing < 0) return undefined;
    const id = setTimeout(() => {
      if (playing >= path.length - 1) setAuto(false);
      else setPlaying(playing + 1);
    }, TRACK_MS);
    return () => clearTimeout(id);
  }, [auto, playing, t0, setPlaying]);
  const pick = (i) => { setAuto(false); setPlaying(playing === i ? -1 : i); };
  return (
    <div className="ab-tracks" ref={box}>
      <div className="ab-tracks-top">
        <button className="ab-playall" onClick={() => { if (auto) { setAuto(false); } else { setAuto(true); setPlaying(0); } }} aria-pressed={auto}>
          <span aria-hidden="true">{auto ? '❚❚' : '▶'}</span>{auto ? 'Pause' : 'Play it all'}
        </button>
        <span className="ab-meta">{path.length} tracks · from code to design</span>
      </div>
      <ol className="ab-list">
        {path.map((p, i) => {
          const on = playing === i;
          const f = feats(p);
          const last = i === path.length - 1;
          return (
            <li key={p.title} className={`ab-track ${on ? 'on' : ''} ${last ? 'next' : ''}`}>
              <button className="ab-row" onClick={() => pick(i)} aria-expanded={on}>
                <span className="ab-no" aria-hidden="true">
                  <span className="ab-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ab-eq"><i /><i /><i /><i /></span>
                </span>
                <span className="ab-title">
                  <b>{p.title}</b>
                  <span>{p.where}{f.length > 0 && <em> · feat. {f.join(' & ')}</em>}</span>
                </span>
                <span className="ab-when">{p.when}</span>
              </button>
              <div className="ab-more">
                <div>
                  <p>{p.note}</p>
                  {last && <button className="btn btn-dark" onClick={openBadge}>Open my note <Arrow /></button>}
                </div>
              </div>
              <span className="ab-prog" aria-hidden="true" style={on && auto ? { animationDuration: `${TRACK_MS}ms` } : undefined} key={on ? `p${t0}` : 'off'} />
            </li>
          );
        })}
      </ol>
      <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost ab-resume">Full resume <Arrow dir="up-right" /></a>
    </div>
  );
}

/* ───────── liner notes: credits, a few facts, the photo booklet ───────── */
function LinerNotes() {
  const facts = littleThings.filter((t) => NOT_IN_TRACKS.includes(t.front));
  return (
    <div className="ab-liner">
      <div className="ab-credits">
        <h3 className="ab-col-h">Credits</h3>
        <dl>
          {Object.entries(toolkit).map(([g, items]) => (
            <div key={g}>
              <dt>{g}</dt>
              <dd>{items.map((t, i) => <span key={t}>{t}{i < items.length - 1 ? ' · ' : ''}</span>)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="ab-facts">
        <h3 className="ab-col-h">Between the songs</h3>
        <ul>
          {facts.map((t) => (
            <li key={t.front}><span className="ab-fact-ic" aria-hidden="true">{t.icon}</span><div><b>{t.front}</b><p>{t.back}</p></div></li>
          ))}
        </ul>
      </div>
      <div className="ab-booklet">
        <h3 className="ab-col-h">From the booklet</h3>
        <ul className="ab-photos">
          {photos.map((p, i) => (
            <li key={p.caption} style={{ '--r': `${[-4, 3, -2, 4, -3, 2][i % 6]}deg`, '--z': photos.length - i }}>
              <figure className={`f-${i % 4}`}>
                {p.src ? <img src={asset(p.src)} alt={p.caption} loading="lazy" /> : <span className="ab-ph" role="img" aria-label={`Photo to come: ${p.caption}`}>photo soon</span>}
                <figcaption>{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function About() {
  const [playing, setPlaying] = useState(-1);
  const [side, setSide] = useState('A');
  return (
    <div className="about ab">
      <section className="wrap ab-hero">
        <div className="ab-hero-text">
          <Reveal as="p" className="scribble">hey there!</Reveal>
          <Reveal as="h1" className="about-title" delay={60}>I’m <span className="s">Tushita</span>.</Reveal>
          <Reveal as="p" className="about-lead" delay={120}>
            Engineer turned designer, now studying design at NC State.
          </Reveal>
          <Reveal as="p" className="about-short" delay={180}>
            I spent my first job writing code at Tech Mahindra, then moved across the world to study design at NC State.
            Now I design for the people at the other end of the screen, and I still love a good bug hunt.
          </Reveal>
          <Reveal as="p" className="ab-avail" delay={220}><i aria-hidden="true" />{profile.availability}</Reveal>
        </div>
        <Reveal delay={150}><Record spinning={playing >= 0} side={side} onFlip={() => setSide((s) => (s === 'A' ? 'B' : 'A'))} /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <p className="scribble">so far</p>
          <h2 className="h2">How I <span className="s">got here</span></h2>
        </Reveal>
        <Reveal><Tracklist playing={playing} setPlaying={setPlaying} /></Reveal>
      </section>

      <section className="wrap sec">
        <Reveal className="sec-head">
          <p className="scribble">the fine print</p>
          <h2 className="h2">Liner <span className="s">notes</span></h2>
        </Reveal>
        <Reveal><LinerNotes /></Reveal>
      </section>

      <Reveal as="p" className="wrap made-by">
        <span className="scribble">p.s.</span> I designed and built this site myself, from the first sketch to the last line of code.
      </Reveal>
    </div>
  );
}
