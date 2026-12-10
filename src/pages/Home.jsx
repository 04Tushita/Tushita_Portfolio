import React, { useEffect, useRef, useState } from 'react';
import { profile, featured } from '../data/profile';
import { projects } from '../data/projects';
import { ProjectLink } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* ───────── hero: designer view / developer view ───────── */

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

function Hero() {
  const [dev, setDev] = useState(false);
  return (
    <section className={`hero ${dev ? 'is-dev' : ''}`} aria-label="Introduction">
      <div className="wrap hero-in">
        <Reveal className="hero-top">
          <span className="pill"><i className="dot" /> {profile.availability}</span>
          <span className="pill ghost">Product &amp; UX Designer · {profile.location}</span>
        </Reveal>

        <div className="hero-stage">
          <div className="hero-design" aria-hidden={dev}>
            <div className="hero-text">
            <Reveal as="h1" className="hero-title" delay={80}>
              Hi, I’m <span className="hero-name">Tushita Kaul</span>, a product designer who speaks both <span className="hl">design</span> and <span className="hl hl2">code</span>.
            </Reveal>
            <div className="hero-row">
              <Reveal as="p" className="intro" delay={160}>
                I started out as a software engineer at Tech Mahindra. Now, in NC State’s Master of Graphic &amp; Experience
                Design, I research how people really work and design AI and enterprise tools they can understand, question and trust.
              </Reveal>
              <Reveal className="hero-ctas" delay={240}>
                <a href="#work" className="btn btn-dark">See my work <Arrow dir="down" /></a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">Resume <Arrow dir="up-right" /></a>
              </Reveal>
            </div>
            </div>
            <div className="hero-portrait" aria-hidden="true">
              <div className="arch-photo"><span>Photo coming soon</span></div>
              <span className="arch-tag a">Designer</span>
              <span className="arch-tag b">&amp; developer</span>
            </div>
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

function Meta({ p }) {
  return (
    <dl className="sc-meta">
      <div><dt>Role</dt><dd>{p.meta.Role}</dd></div>
      <div><dt>{p.meta.Team ? 'Team' : p.meta.Course ? 'Course' : 'Scope'}</dt><dd>{p.meta.Team || p.meta.Course || `${p.meta.Projects} projects`}</dd></div>
      <div><dt>When</dt><dd>{p.meta.Duration || p.meta.Timeline}</dd></div>
    </dl>
  );
}

const ctaFor = (p) => (p.comingSoon ? 'See the layout' : p.external ? 'Explore the case study' : 'Read the case study');

function Detail({ p, i, total }) {
  return (
    <>
      <div className="sc-top">
        <span className="num">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span>{p.type}</span>
      </div>
      <h3 className="sc-title">{p.title}</h3>
      <p className="sc-hook">{p.hook}</p>
      <p className="sc-sum">{p.summary}</p>
      <Meta p={p} />
      <div className="sc-ctas">
        <ProjectLink p={p} className="btn btn-dark">{ctaFor(p)} <Arrow /></ProjectLink>
        {p.links && <a href={asset('specsight/#try')} className="btn btn-ghost">Try the prototype</a>}
      </div>
    </>
  );
}

/* One project shot. A little cursor bubble follows the mouse and the image leans toward it. */
function Shot({ p, i, total }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    el.style.setProperty('--rx', `${(0.5 - y) * 5}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
  };
  const leave = () => { ['--rx', '--ry'].forEach((k) => ref.current.style.setProperty(k, '0deg')); };
  return (
    <div className={`sc-item tone-${p.color}`} data-shot={i}>
      <ProjectLink p={p} className="sc-shot" aria-label={`${p.title}: ${ctaFor(p)}`}>
        <span className="sc-frame" ref={ref} onMouseMove={move} onMouseLeave={leave}>
          {p.thumb ? <img src={asset(p.thumb)} alt={`${p.title} preview`} loading={i < 2 ? 'eager' : 'lazy'} /> : <AccessCover />}
          <span className="sc-cursor" aria-hidden="true">{p.comingSoon ? 'Peek' : 'Open'} <Arrow dir="up-right" size={14} /></span>
          <span className="sc-tag" aria-hidden="true">{String(i + 1).padStart(2, '0')} · {p.title}</span>
        </span>
      </ProjectLink>
      <div className="sc-mobile"><Detail p={p} i={i} total={total} /></div>
    </div>
  );
}

function Work() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const items = ref.current?.querySelectorAll('[data-shot]') || [];
        const mid = window.innerHeight * 0.5;
        let best = 0, d = 1e9;
        items.forEach((el, k) => {
          const r = el.getBoundingClientRect();
          const dd = Math.abs(r.top + r.height / 2 - mid);
          if (dd < d) { d = dd; best = k; }
        });
        setActive(best);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const go = (k) => ref.current.querySelector(`[data-shot="${k}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const p = projects[active];
  return (
    <section id="work" className="wrap sec work" aria-labelledby="work-title">
      <Reveal className="sec-head row">
        <div>
          <span className="eyebrow">My work</span>
          <h2 id="work-title" className="h2">Five projects, five very different <span className="s">groups of people</span>.</h2>
        </div>
        <p className="lede">Intelligence analysts, developers, museum visitors, students and people a typical design leaves out.</p>
      </Reveal>
      <div className="showcase" ref={ref}>
        <aside className="sc-info">
          <ol className="sc-index" aria-label="Projects">
            {projects.map((x, k) => (
              <li key={x.id}>
                <button className={k === active ? 'on' : ''} onClick={() => go(k)}>
                  <i>{String(k + 1).padStart(2, '0')}</i><span>{x.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className={`sc-detail tone-${p.color}`} key={p.id}>
            <Detail p={p} i={active} total={projects.length} />
          </div>
        </aside>
        <div className="sc-media">
          {projects.map((x, k) => <Shot key={x.id} p={x} i={k} total={projects.length} />)}
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section id="featured" className="wrap sec" aria-labelledby="feat-title">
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

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Featured />
    </>
  );
}
