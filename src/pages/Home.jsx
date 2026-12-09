import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, featured } from '../data/profile';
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
        <Reveal className="hero-top" data-spec="nav · flex · gap 10">
          <span className="pill"><i className="dot" /> {profile.availability}</span>
          <span className="pill ghost">Product &amp; UX Designer · {profile.location}</span>
        </Reveal>

        <Reveal as="h1" className="hero-title" delay={80} data-spec="h1 · Bricolage Grotesque 700 · 76px / 1.02 · #3A1D23">
          Hi, I’m Tushita. A product designer who started out <span className="hl">writing code</span>.
        </Reveal>

        <div className="hero-row">
          <Reveal as="p" className="intro" delay={160} data-spec="p · Inter 400 · 21px / 1.55 · max 46ch">
            Now I research how people really work, and design tools, especially AI tools, that they can
            understand, question and trust. Currently at NC State; before that, a software engineer at Tech Mahindra.
          </Reveal>
          <Reveal className="hero-ctas" delay={240} data-spec="div · flex · gap 10">
            <a href="#work" className="btn btn-dark">See my work <Arrow dir="down" /></a>
            <button className="btn btn-ghost" onClick={openBadge}>The 30-second version</button>
          </Reveal>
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
          <span className="hint">{dev ? '↳ Same page, now with redlines and specs.' : '↳ Flip it. I speak both.'}</span>
        </Reveal>

        <div className="dev-panel" aria-hidden={!dev}>
          <TypedCode run={dev} />
          <p className="dev-note">This is how I think about handoff: every size, space and colour named, so nothing gets lost between Figma and the build.</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── work: big project cards that stack as you scroll ───────── */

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

function ProjectCard({ p, i, total }) {
  const cta = p.comingSoon ? 'See the layout' : p.external ? 'Explore the case study' : 'Read the case study';
  return (
    <article className={`pcard tone-${p.color}`} style={{ '--i': i, top: `calc(92px + ${i * 16}px)` }} data-pcard>
      <ProjectLink p={p} className="pcard-media" aria-label={`${p.title}: ${cta}`}>
        {p.thumb ? <img src={asset(p.thumb)} alt={`${p.title} preview`} loading={i < 2 ? 'eager' : 'lazy'} /> : <AccessCover />}
        <span className="pcard-go">{cta} <Arrow /></span>
      </ProjectLink>
      <div className="pcard-text">
        <div className="pcard-top">
          <span className="num">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <span>{p.type}</span>
        </div>
        <h3>{p.title}</h3>
        <p className="pcard-hook">{p.hook}</p>
        <p className="pcard-sum">{p.summary}</p>
        <dl className="pcard-meta">
          <div><dt>Role</dt><dd>{p.meta.Role}</dd></div>
          <div><dt>{p.meta.Team ? 'Team' : p.meta.Course ? 'Course' : 'Scope'}</dt><dd>{p.meta.Team || p.meta.Course || `${p.meta.Projects} projects`}</dd></div>
          <div><dt>When</dt><dd>{p.meta.Timeline}</dd></div>
        </dl>
        <div className="pcard-ctas">
          <ProjectLink p={p} className="btn btn-dark">{cta} <Arrow /></ProjectLink>
          {p.links && <a href={asset('specsight/#try')} className="btn btn-ghost">Try the prototype</a>}
        </div>
      </div>
    </article>
  );
}

function Work() {
  const ref = useRef(null);
  // As the next card slides over, the one underneath eases back a little.
  useEffect(() => {
    const cards = Array.from(ref.current.querySelectorAll('[data-pcard]'));
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cards.forEach((c, i) => {
          const next = cards[i + 1];
          if (!next) return c.style.setProperty('--k', 0);
          const a = c.getBoundingClientRect();
          const b = next.getBoundingClientRect();
          const k = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height));
          c.style.setProperty('--k', k.toFixed(3));
        });
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return (
    <section id="work" className="wrap sec work" aria-labelledby="work-title">
      <Reveal className="sec-head row">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2 id="work-title" className="h2">Five projects, five very different <span className="s">groups of people</span>.</h2>
        </div>
        <p className="lede">Intelligence analysts, developers, museum visitors, students and people a typical design leaves out.</p>
      </Reveal>
      <div className="stack" ref={ref}>
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} total={projects.length} />)}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="wrap sec" aria-labelledby="feat-title">
      <Reveal className="sec-head row">
        <div>
          <span className="eyebrow">Featured</span>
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

function AboutTeaser() {
  return (
    <section className="wrap sec">
      <Reveal className="teaser">
        <div className="teaser-photo" aria-hidden="true"><span>Photo coming soon</span></div>
        <div className="teaser-text">
          <span className="eyebrow">Off the case studies</span>
          <h2 className="h2">There’s a bit more to me than <span className="s">case studies</span>.</h2>
          <p>I swapped code for design and moved across the world to study it. I teach, I ran our program’s social media, and I sing whenever I get the chance.</p>
          <Link to="/about" className="btn btn-dark">Get to know me <Arrow /></Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Featured />
      <AboutTeaser />
    </>
  );
}
