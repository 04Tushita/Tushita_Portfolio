import React, { useEffect, useRef } from 'react';
import { profile, experience, toolkit } from '../data/profile';
import { openBadge } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

const LOGOS = { 'NC State University': 'logos/nc-state.png', 'Tech Mahindra': 'logos/tech-mahindra.png' };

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
          <Reveal as="p" className="ab2-body big" delay={120}>
            I’m a product and UX designer, studying for my Master of Graphic &amp; Experience Design at NC State.
            I love the part of a project where you sit with people, listen closely and find the small moments where
            things quietly go wrong. So far that has taken me from AI tools for intelligence analysts to an interactive
            butterfly exhibit and a lot of accessibility testing.
          </Reveal>
          <Reveal as="p" className="ab2-body" delay={170}>
            Next, I want to join a team where I can keep learning, design with care and make things that feel simple to
            the people who use them. Off the clock, music is my reset button. I sing whenever I get the chance.
          </Reveal>
          <Reveal className="ab2-ctas" delay={240}>
            <button className="btn btn-dark" onClick={openBadge}>Open my note <Arrow /></button>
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

      <section className="wrap ab2-xp" aria-labelledby="xp-h">
        <h2 id="xp-h" className="ab2-h">Where I’ve been</h2>
        <ol className="xp">
          {experience.map((e, k) => {
            const logo = LOGOS[e.org];
            const now = /now/i.test(e.period);
            return (
              <Reveal as="li" key={e.title} className={`xp-item ${k % 2 ? 'r' : 'l'} ${now ? 'now' : ''}`} delay={k * 60}>
                <span className="xp-node" aria-hidden="true">{logo ? <img src={asset(logo)} alt="" /> : <b>{e.org.split(' ')[0]}</b>}</span>
                <div className="xp-card">
                  <span className="xp-when">{e.period}{now && <i>Now</i>}</span>
                  <b>{e.title}</b>
                  <span className="xp-org">{e.org}</span>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section className="wrap ab2-tools-sec">
        <Reveal>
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
