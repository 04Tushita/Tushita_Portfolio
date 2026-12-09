import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, traits, featured } from '../data/profile';
import { projects } from '../data/projects';
import { openBadge, ProjectLink } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* ───────── hero: designer view / developer view ───────── */

const CODE = `const tushita = {
  role: "Product & UX Designer",
  before: "Software Engineer @ Tech Mahindra",
  now: "MGXD @ NC State",
  loves: ["research", "AI that explains itself", "clean handoffs"],
  offScreen: "singing",
  status: "open to full-time roles",
};`;

function highlight(src) {
  // tiny syntax colouring: keys, strings, keywords, punctuation
  return src.split(/("[^"]*"|\b(?:const)\b|\b\w+(?=:)|[{}[\],;=])/g).map((part, i) => {
    if (!part) return null;
    let c = '';
    if (part.startsWith('"')) c = 'c-str';
    else if (part === 'const') c = 'c-kw';
    else if (/^\w+$/.test(part) && src.includes(part + ':')) c = 'c-key';
    else if (/^[{}[\],;=]$/.test(part)) c = 'c-pun';
    return c ? <span key={i} className={c}>{part}</span> : part;
  });
}

function TypedCode({ run }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return setN(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(CODE.length);
    let i = 0;
    const id = setInterval(() => {
      i += 3;
      setN(Math.min(i, CODE.length));
      if (i >= CODE.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [run]);
  return (
    <pre className="code" aria-label="My introduction, written as code">
      <span className="code-bar"><i /><i /><i /><b>tushita.js</b></span>
      <code>{highlight(CODE.slice(0, n))}<span className="caret" aria-hidden="true" /></code>
    </pre>
  );
}

function Hero() {
  const [dev, setDev] = useState(false);
  return (
    <section className={`hero ${dev ? 'inspect' : ''}`} aria-label="Introduction">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="wrap hero-in">
        <Reveal className="hero-top" data-spec="div · flex · gap 12px">
          <span className="pill"><i className="dot" /> {profile.availability}</span>
          <span className="pill ghost">{profile.location}</span>
        </Reveal>

        <Reveal as="p" className="hello" delay={60}>Hello, I’m</Reveal>
        <Reveal as="h1" className="name" delay={120} data-spec="h1 · Fraunces 600 · clamp(72px, 15vw, 208px) · #7B2D3B">
          <span className="br" aria-hidden="true">&lt;</span>Tushita <em>Kaul</em><span className="br" aria-hidden="true">&nbsp;/&gt;</span>
        </Reveal>
        <div className="gap-mark" aria-hidden="true"><span>32</span></div>

        <div className="hero-row">
          <Reveal as="p" className="intro" delay={200} data-spec="p · Inter 400 · 22px / 1.5 · max 34ch">
            A product &amp; UX designer who used to be a software engineer. I research how people really work,
            then design tools, especially AI tools, that they can <span className="u">understand, question and trust.</span>
          </Reveal>
          <Reveal className="hero-side" delay={280} data-spec="aside · grid · gap 14px">
            <dl className="hero-facts">
              <div><dt>Now</dt><dd>MGXD at NC State</dd></div>
              <div><dt>Before</dt><dd>Software Engineer at Tech Mahindra</dd></div>
              <div><dt>Into</dt><dd>AI, enterprise &amp; developer tools</dd></div>
            </dl>
          </Reveal>
        </div>

        <Reveal className="hero-controls" delay={340}>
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
          <span className="scribble" aria-hidden="true">
            <svg width="40" height="20" viewBox="0 0 44 22" fill="none"><path d="M42 16C30 18 14 14 5 6m0 0l1 8m-1-8l8 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {dev ? 'same me, now with redlines' : 'flip it, I speak both'}
          </span>
        </Reveal>

        <div className="dev-panel" aria-hidden={!dev}>
          <TypedCode run={dev} />
          <p className="dev-note">This is how I think about handoff: every spacing, size and colour named, so nothing gets lost between Figma and the build.</p>
        </div>

        <Reveal className="hero-ctas" delay={400}>
          <a href="#work" className="btn btn-dark">See my work <Arrow dir="down" /></a>
          <button className="btn btn-ghost" onClick={openBadge}>The 30-second version</button>
        </Reveal>
      </div>
    </section>
  );
}

function Ribbon() {
  const row = [...traits, ...traits];
  return (
    <div className="ribbon" aria-label={`A few things about me: ${traits.join(', ')}`}>
      <div className="ribbon-track" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i}>{t}<svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 1l1.6 5.4L15 8l-5.4 1.6L8 15l-1.6-5.4L1 8l5.4-1.6z" fill="currentColor" /></svg></span>
        ))}
      </div>
    </div>
  );
}

/* ───────── work ───────── */

export function AccessCover() {
  return (
    <svg className="access-cover" viewBox="0 0 640 420" role="img" aria-label="Accessibility projects cover">
      <rect width="640" height="420" fill="#f6e0dc" />
      <circle cx="520" cy="80" r="140" fill="#efc9c3" />
      <text x="56" y="250" fontFamily="Fraunces, Georgia, serif" fontSize="210" fontWeight="600" fill="#7b2d3b">Aa</text>
      <g transform="translate(56 300)">
        {['#3b1e24', '#7b2d3b', '#c97b84', '#f0cf7e', '#fcf7f2'].map((c, i) => (
          <rect key={c} x={i * 56} y="0" width="46" height="46" rx="12" fill={c} stroke="#3b1e24" strokeOpacity=".15" />
        ))}
        <text x="0" y="78" fontFamily="JetBrains Mono, monospace" fontSize="15" fill="#6b4f55">contrast 7.4 : 1 · AAA</text>
      </g>
      <g transform="translate(390 200)">
        <rect width="190" height="64" rx="32" fill="#fcf7f2" />
        <rect x="-7" y="-7" width="204" height="78" rx="39" fill="none" stroke="#7b2d3b" strokeWidth="4" strokeDasharray="10 8" />
        <text x="95" y="40" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="20" fill="#3b1e24">Focus me</text>
      </g>
      <g transform="translate(420 310)" fill="#3b1e24">
        <path d="M0 0l0 54 14-14 10 22 9-4-10-21 19-1z" />
      </g>
    </svg>
  );
}

function Tilt({ children, className = '' }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(x * 100 + 50).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100 + 50).toFixed(1)}%`);
  };
  const leave = () => {
    const el = ref.current;
    ['--rx', '--ry'].forEach((k) => el.style.setProperty(k, '0deg'));
  };
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

function WorkCard({ p, i }) {
  return (
    <Reveal className={`wcard tone-${p.color} ${i === 0 ? 'wide' : ''}`} delay={(i % 2) * 90}>
      <ProjectLink p={p} className="wcard-link" aria-label={`${p.title}: ${p.hook}`}>
        <Tilt className="wcard-media">
          <div className="wcard-shine" aria-hidden="true" />
          {p.thumb ? <img src={asset(p.thumb)} alt="" loading="lazy" /> : <AccessCover />}
          <span className="wcard-go">{p.comingSoon ? 'Peek at the layout' : p.external ? 'Explore the case study' : 'Read the case study'} <Arrow /></span>
          {p.comingSoon && <span className="wcard-soon">Write-up coming soon</span>}
        </Tilt>
        <div className="wcard-text">
          <div className="wcard-top">
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <span>{p.type}</span>
            <span className="dim">{p.year}</span>
          </div>
          <h3>{p.title}</h3>
          <p className="wcard-hook">{p.hook}</p>
          <p className="wcard-sum">{p.summary}</p>
          <ul className="wcard-meta">
            <li>{p.meta.Role}</li>
            <li>{p.meta.Team || p.meta.Course || `${p.meta.Projects} projects`}</li>
            <li>{p.meta.Timeline}</li>
          </ul>
        </div>
      </ProjectLink>
    </Reveal>
  );
}

function Featured() {
  return (
    <section className="wrap sec" aria-labelledby="feat-title">
      <Reveal className="sec-head row">
        <div>
          <span className="eyebrow">Featured</span>
          <h2 id="feat-title" className="h2">Where my work has <em>shown up</em>.</h2>
        </div>
        <p className="lede">Two projects that NC State has written about.</p>
      </Reveal>
      <div className="feat-grid">
        {featured.map((f, i) => (
          <Reveal key={f.href} delay={i * 100}>
            <a className="feat-card" href={f.href} target="_blank" rel="noreferrer">
              <div className="feat-img"><img src={asset(f.thumb)} alt="" loading="lazy" /></div>
              <div className="feat-text">
                <span className="feat-src">{f.source} · {f.date}</span>
                <h3>{f.title}</h3>
                <p>{f.note}</p>
                <span className="feat-go">Read the feature <Arrow dir="up-right" /></span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="wrap sec">
      <Reveal className="teaser">
        <div className="teaser-arch" aria-hidden="true">
          <div className="arch-photo"><span>TK</span></div>
          <span className="arch-tag a">ex-engineer</span>
          <span className="arch-tag b">researcher</span>
          <span className="arch-tag c">singer</span>
        </div>
        <div className="teaser-text">
          <span className="eyebrow light">Off the case studies</span>
          <h2 className="h2">The person behind <em>the process</em>.</h2>
          <p>I swapped code for design, moved across the world for it, became a TA, and still sing whenever I get the chance. There’s a bit more to me than case studies.</p>
          <Link to="/about" className="btn btn-light">Get to know me <Arrow /></Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ribbon />
      <section id="work" className="wrap sec work" aria-labelledby="work-title">
        <Reveal className="sec-head row">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 id="work-title" className="h2">Things I’ve <em>researched, designed</em> and built.</h2>
          </div>
          <p className="lede">Intelligence analysts, developers, museum visitors and students. Each project starts with the people.</p>
        </Reveal>
        <div className="wgrid">
          {projects.map((p, i) => <WorkCard key={p.id} p={p} i={i} />)}
        </div>
      </section>
      <Featured />
      <AboutTeaser />
    </>
  );
}
