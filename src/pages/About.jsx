import React, { useEffect, useRef } from 'react';
import { profile, experience, toolkit } from '../data/profile';
import { openBadge } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

const reduce = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* Photos for the wheel. Alt text says what is in each picture. */
const SNAPS = [
  { src: 'about/lights.webp', alt: 'Tushita in front of a tall Christmas tree covered in lights and red ornaments' },
  { src: 'about/explore.webp', alt: 'Tushita peeking through the round O of the Exploratorium sign' },
  { src: 'about/red.webp', alt: 'Tushita in a red dress against a bright yellow wall' },
  { src: 'about/glass.webp', alt: 'Tushita shrugging playfully in front of a glass office tower' },
  { src: 'about/shrug.webp', alt: 'Tushita in a cream sweater dress, hands raised in a shrug' },
  { src: 'about/selfie.webp', alt: 'A close-up selfie of Tushita, hair blowing across her face' },
];

/* A wheel of photos that turns as you scroll past it. Nothing to click. */
function PhotoWheel() {
  const box = useRef(null);
  const wheel = useRef(null);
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
        wheel.current.style.setProperty('--turn', `${(0.5 - p) * 70}deg`);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const n = SNAPS.length;
  return (
    <div className="ab-wheel" ref={box}>
      <ul className="ab-ring" ref={wheel} aria-label="Photos of me">
        {SNAPS.map((s, i) => (
          <li key={s.src} style={{ '--a': `${(i - (n - 1) / 2) * 15}deg`, '--t': `${[-3, 2, -2, 3, -1, 2][i]}deg` }}>
            <img src={asset(s.src)} alt={s.alt} loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <div className="about ab2">
      <section className="wrap ab2-hero">
        <div className="ab2-text">
          <Reveal as="p" className="eyebrow">About me</Reveal>
          <Reveal as="h1" className="ab2-title" delay={60}>I’m <span className="s">Tushita</span>.</Reveal>
          <Reveal as="p" className="ab2-lead" delay={120}>
            Engineer turned designer, now studying design at NC State.
          </Reveal>
          <Reveal as="p" className="ab2-body" delay={160}>
            I spent my first job writing code at Tech Mahindra, then moved across the world to study design at NC State.
            Now I design for the people at the other end of the screen, and I still love a good bug hunt.
          </Reveal>
          <Reveal as="p" className="ab2-body" delay={200}>
            Music is my reset button. I sing whenever I get the chance.
          </Reveal>
          <Reveal className="ab2-ctas" delay={240}>
            <button className="btn btn-dark" onClick={openBadge}>Open my note <Arrow /></button>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">Resume <Arrow dir="up-right" /></a>
          </Reveal>
        </div>
        <Reveal className="ab2-photo" delay={120}>
          <img src={asset('about/autumn.webp')} alt="Tushita leaning on a wooden railing among autumn trees, smiling" />
          <span className="ab2-tag">MGXD ’27 · NC State</span>
        </Reveal>
      </section>

      <section className="ab2-snaps" aria-labelledby="snaps-h">
        <div className="wrap">
          <h2 id="snaps-h" className="ab2-h">Off the clock</h2>
        </div>
        <PhotoWheel />
      </section>

      <section className="wrap ab2-cols">
        <Reveal>
          <h2 className="ab2-h">Experience</h2>
          <ul className="ab2-exp">
            {experience.map((e) => (
              <li key={e.title}>
                <span className="ab2-when">{e.period}</span>
                <span><b>{e.title}</b><i>{e.org}</i></span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="ab2-h">Toolkit</h2>
          <div className="ab2-tools">
            {Object.entries(toolkit).map(([g, items]) => (
              <div key={g}>
                <h3>{g}</h3>
                <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
