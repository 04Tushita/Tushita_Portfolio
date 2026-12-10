import React, { useEffect, useRef, useState } from 'react';
import { profile, featured, places } from '../data/profile';
import { projects } from '../data/projects';
import { ProjectLink } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* ───────── small brand symbols, used until real logo files are added ───────── */
const ICONS = {
  code: <path d="M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5M13.5 5l-3 14" />,
  cap: <><path d="M2.5 9.5L12 5l9.5 4.5L12 14z" /><path d="M6.5 11.5v4c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4M21.5 9.5v5" /></>,
  nodes: <><circle cx="6" cy="7" r="2.4" /><circle cx="18" cy="7" r="2.4" /><circle cx="12" cy="17.5" r="2.4" /><path d="M8.2 8l2.6 7.4M15.8 8l-2.6 7.4M8.4 7h7.2" /></>,
  butterfly: <><path d="M12 8v10" /><path d="M12 10c-2-4.5-7.5-6-8.5-3.5-1 2.6 1.6 5.7 5.5 5.7-3 1.2-3.6 4.6-1.4 5.3 2 .6 3.7-2.2 4.4-4.5.7 2.3 2.4 5.1 4.4 4.5 2.2-.7 1.6-4.1-1.4-5.3 3.9 0 6.5-3.1 5.5-5.7-1-2.5-6.5-1-8.5 3.5z" /></>,
  book: <><path d="M4 5.5c2.8-.8 5.5-.4 8 1.3 2.5-1.7 5.2-2.1 8-1.3v13c-2.8-.8-5.5-.4-8 1.3-2.5-1.7-5.2-2.1-8-1.3z" /><path d="M12 6.8v13" /></>,
};

/* A logo if the file exists in public/logos, otherwise the brand-coloured symbol. */
function Logo2({ it, size = 22 }) {
  const [logo, setLogo] = useState(true);
  return logo ? (
    <img className="j-logo" src={asset(it.logo)} alt="" onError={() => setLogo(false)} />
  ) : (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[it.icon]}</svg>
  );
}

/* Then → now → next: a little path with a dot travelling along it. */
function Journey() {
  const then = places[0].items[0], now = places[1].items[0], partners = places[2].items;
  return (
    <div className="journey-wrap">
      <ol className="journey" aria-label="My path so far">
        <li className="jstop" style={{ '--c': then.color }}>
          <span className="jic"><Logo2 it={then} /></span>
          <span className="jtx"><i>Then</i><b>Software Engineer</b><em>{then.name}</em></span>
        </li>
        <li className="jline" aria-hidden="true"><span /></li>
        <li className="jstop" style={{ '--c': now.color }}>
          <span className="jic"><Logo2 it={now} /></span>
          <span className="jtx"><i>Now</i><b>Design grad student</b><em>{now.name}</em></span>
        </li>
        <li className="jline" aria-hidden="true"><span /></li>
        <li className="jstop next">
          <span className="jic">✦</span>
          <span className="jtx"><i>Next</i><b>Product Designer</b><em>on your team?</em></span>
        </li>
      </ol>
      <p className="partners">
        <span className="partners-k">Designed with</span>
        {partners.map((it) => (
          <span key={it.name} className="partner" style={{ '--c': it.color }} title={it.note}>
            <span className="partner-ic"><Logo2 it={it} size={15} /></span>{it.name === 'LAS' ? 'Laboratory for Analytic Sciences' : it.name}
          </span>
        ))}
      </p>
    </div>
  );
}

/* ───────── developer view: the same intro, as code ───────── */
const CODE = `const tushita = {
  name: "Tushita Kaul",
  role: "Product & UX Designer",
  before: "Software Engineer @ Tech Mahindra",
  now: "MGXD @ NC State",
  designs: ["AI tools", "enterprise UX", "research"],
  prototypes: ["Figma", "HTML/CSS/JS", "React"],
  status: "open to full-time roles",
};

export default <Portfolio {...tushita} />;`;

function highlight(src) {
  return src.split(/("[^"]*"|\b(?:const|export|default)\b|<\/?\w+|\/>|\b\w+(?=:)|[{}[\],;=.])/g).map((part, i) => {
    if (!part) return null;
    let c = '';
    if (part.startsWith('"')) c = 'c-str';
    else if (/^(const|export|default)$/.test(part)) c = 'c-kw';
    else if (part.startsWith('<') || part === '/>') c = 'c-tag';
    else if (/^\w+$/.test(part) && src.includes(part + ':')) c = 'c-key';
    else if (/^[{}[\],;=.]$/.test(part)) c = 'c-pun';
    return c ? <span key={i} className={c}>{part}</span> : part;
  });
}

function Editor({ run, onRun }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return setN(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(CODE.length);
    let i = 0;
    const id = setInterval(() => {
      i += 3;
      setN(Math.min(i, CODE.length));
      if (i >= CODE.length) clearInterval(id);
    }, 14);
    return () => clearInterval(id);
  }, [run]);
  const lines = CODE.slice(0, n).split('\n');
  return (
    <div className="editor" aria-label="My introduction, written as code">
      <div className="ed-bar">
        <span className="ed-dots"><i /><i /><i /></span>
        <span className="ed-tab">tushita.jsx</span>
        <button className="ed-run" onClick={onRun}>▶ Run it</button>
      </div>
      <pre className="ed-code">
        <code>
          {lines.map((ln, k) => (
            <span className="ed-line" key={k}>
              <i>{k + 1}</i>
              <span>{highlight(ln)}{k === lines.length - 1 && <span className="caret" aria-hidden="true" />}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

/* ───────── the arch: her logo shape, in layers that follow the mouse. Click it for sparkles. ───────── */
const LAYERS = ['var(--maroon)', 'var(--rose)', 'var(--apricot)', 'var(--butter)', 'var(--sage)'];
function Arch() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const on = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--px', ((e.clientX - (r.left + r.width / 2)) / window.innerWidth).toFixed(3));
      el.style.setProperty('--py', ((e.clientY - (r.top + r.height / 2)) / window.innerHeight).toFixed(3));
    };
    window.addEventListener('mousemove', on, { passive: true });
    return () => window.removeEventListener('mousemove', on);
  }, []);
  const burst = (e) => window.dispatchEvent(new CustomEvent('sparkle-burst', { detail: { x: e.clientX, y: e.clientY } }));
  return (
    <button className="arch" ref={ref} onClick={burst} aria-label="A little arch. Click it.">
      {LAYERS.map((c, i) => (
        <span key={c} className="arch-layer" style={{ '--i': i, background: c }} />
      ))}
      <span className="arch-face" aria-hidden="true"><i /><i /><b /></span>
      {[0, 1, 2, 3].map((i) => <span key={i} className={`arch-spark s${i}`} aria-hidden="true" />)}
      <span className="arch-hint">psst, click me</span>
    </button>
  );
}

function Hero() {
  const [dev, setDev] = useState(false);
  return (
    <section className={`hero ${dev ? 'is-dev' : ''}`} aria-label="Introduction">
      <div className="wrap hero-in">
        <div className="hero-stage">
          <div className="hero-design" aria-hidden={dev}>
            <div className="hero-text">
              <Reveal as="p" className="hero-hi scribble">glad you’re here! <span aria-hidden="true">✿</span></Reveal>
              <Reveal as="h1" className="hero-title" delay={60}>I’m <span className="hero-name">Tushita Kaul</span></Reveal>
              <Reveal as="p" className="intro" delay={120}>
                A product designer with an engineer’s brain, making <span className="hl">AI</span> and <span className="hl hl2">enterprise tools</span> feel <span className="hl hl3">simple</span>.
              </Reveal>
              <Reveal delay={180}><Journey /></Reveal>
              <Reveal className="hero-ctas" delay={240}>
                <a href="#work" className="btn btn-dark">See my work <Arrow dir="down" /></a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">Resume <Arrow dir="up-right" /></a>
              </Reveal>
            </div>
            <Reveal className="hero-art" delay={200}><Arch /></Reveal>
          </div>
          <div className="hero-code" aria-hidden={!dev}>
            <Editor run={dev} onRun={() => setDev(false)} />
          </div>
        </div>

        <Reveal className="hero-controls" delay={320}>
          <div className="toggle" role="radiogroup" aria-label="View this introduction as">
            <span className="toggle-thumb" style={{ transform: dev ? 'translateX(100%)' : 'none' }} />
            <button role="radio" aria-checked={!dev} className={!dev ? 'on' : ''} onClick={() => setDev(false)}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13l2.5-.5L13 5 11 3 3.5 10.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              Designer view
            </button>
            <button role="radio" aria-checked={dev} className={dev ? 'on' : ''} onClick={() => setDev(true)}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.5 4L2 8l3.5 4M10.5 4L14 8l-3.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Developer view
            </button>
          </div>
          <span className="hint">{dev ? '↳ Same intro, compiled differently.' : '↳ Flip it. I speak both.'}</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── work: big cards with a catchy line, a few tags and the shot ───────── */
export function AccessCover() {
  return (
    <svg className="access-cover" viewBox="0 0 800 520" role="img" aria-label="Accessibility projects">
      <defs>
        <linearGradient id="acg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8e6e2" /><stop offset="1" stopColor="#efcfc9" /></linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#acg)" />
      <circle cx="660" cy="90" r="170" fill="#fff" opacity=".35" />
      <text x="70" y="300" fontFamily="Bricolage Grotesque, Inter, sans-serif" fontSize="230" fontWeight="800" letterSpacing="-10" fill="#7b2d3b">Aa</text>
      <g transform="translate(74 360)">
        {['#3a1d23', '#7b2d3b', '#c97b84', '#e9a57e', '#fdf8f3'].map((c, i) => (
          <rect key={c} x={i * 62} y="0" width="50" height="50" rx="14" fill={c} stroke="#3a1d23" strokeOpacity=".12" />
        ))}
        <text x="0" y="86" fontFamily="JetBrains Mono, monospace" fontSize="17" fill="#6a4e54">contrast 7.4 : 1 · AAA</text>
      </g>
      <g transform="translate(470 250)">
        <rect width="230" height="76" rx="38" fill="#fdf8f3" />
        <rect x="-8" y="-8" width="246" height="92" rx="46" fill="none" stroke="#7b2d3b" strokeWidth="4" strokeDasharray="12 9" />
        <text x="115" y="47" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="23" fill="#3a1d23">Focus me</text>
      </g>
      <path d="M560 360l0 62 16-16 12 25 10-5-12-24 22-1z" fill="#3a1d23" />
    </svg>
  );
}

/* The last sentence of the catchy line gets the accent. */
function Catchy({ text }) {
  const m = text.match(/^(.*[.:]\s)(.+)$/);
  if (!m) return <>{text}</>;
  return <>{m[1]}<em>{m[2]}</em></>;
}

function Card({ p, i }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Reveal className={`wcard-wrap ${i % 2 ? 'flip' : ''}`}>
      <ProjectLink p={p} className={`wcard tone-${p.color}`} aria-label={`${p.title}: ${p.hook}`}>
        <span className="wcard-in" ref={ref} onMouseMove={move}>
          <span className="wcard-head">
            <span className="wcard-name"><i>{String(i + 1).padStart(2, '0')}</i>{p.title}</span>
            <span className="wcard-line"><Catchy text={p.hook} /></span>
            <span className="wcard-tags">{p.cardTags.map((t) => <span key={t}>{t}</span>)}</span>
          </span>
          <span className="wcard-shot">
            {p.thumb ? <img src={asset(p.thumb)} alt="" loading={i < 2 ? 'eager' : 'lazy'} /> : <AccessCover />}
          </span>
          <span className="wcard-cursor" aria-hidden="true">{p.comingSoon ? 'Peek' : 'Open'} <Arrow dir="up-right" size={14} /></span>
        </span>
      </ProjectLink>
    </Reveal>
  );
}

function Work() {
  return (
    <section id="work" className="wrap sec work" aria-labelledby="work-title">
      <Reveal className="sec-head work-head">
        <p className="scribble">a few things I’ve made</p>
        <h2 id="work-title" className="h2">My work</h2>
      </Reveal>
      <div className="wgrid">
        {projects.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section id="featured" className="wrap sec" aria-labelledby="feat-title">
      <Reveal className="sec-head row">
        <div>
          <p className="scribble">in the news-ish</p>
          <h2 id="feat-title" className="h2">Where my work has <span className="s">shown up</span>.</h2>
        </div>
        <p className="lede">NC State has written about two of these projects.</p>
      </Reveal>
      <div className="feat-grid">
        {featured.map((f, i) => (
          <Reveal key={f.href} delay={i * 100}>
            <a className="feat" href={f.href} target="_blank" rel="noreferrer">
              <div className="feat-img"><img src={asset(f.thumb)} alt="" loading="lazy" /></div>
              <span className="feat-src">{f.source} · {f.date}</span>
              <h3>{f.title}</h3>
              <p>{f.note}</p>
              <span className="feat-go">Read the feature <Arrow dir="up-right" /></span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Featured />
    </>
  );
}
