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

/* An official logo, with the brand-coloured symbol as a fallback if the file is missing. */
function OrgLogo({ it, className = '' }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    <img className={`org-logo ${className}`} src={asset(it.logo)} alt={it.name} onError={() => setOk(false)} />
  ) : (
    <span className={`org-sym ${className}`} style={{ background: it.color }} role="img" aria-label={it.name}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[it.icon]}</svg>
    </span>
  );
}

/* My journey so far: a thin line with three stops, read top to bottom. No boxes. */
function Journey() {
  const then = places[0].items[0], now = places[1].items[0], partners = places[2].items;
  return (
    <div className="journey-wrap">
      <ol className="trail" aria-label="My journey so far">
        <li className="trail-stop">
          <span className="trail-dot" aria-hidden="true" />
          <span className="trail-when">Previously · 2024 – 2025</span>
          <span className="trail-what">Associate Software Engineer at <OrgLogo it={then} className="inline" /></span>
        </li>
        <li className="trail-stop">
          <span className="trail-dot" aria-hidden="true" />
          <span className="trail-when">Currently · 2025 – now</span>
          <span className="trail-what">Master’s in Graphic &amp; Experience Design at <OrgLogo it={now} className="inline" /></span>
        </li>
        <li className="trail-stop next">
          <span className="trail-dot" aria-hidden="true" />
          <span className="trail-when">Next</span>
          <span className="trail-what">Looking for a full-time <span className="trail-hl">Product Designer</span> role ✦</span>
        </li>
      </ol>
      <div className="partners">
        <span className="partners-k">Designed for</span>
        <ul className="partner-logos">
          {partners.map((it) => <li key={it.name} title={it.note}><OrgLogo it={it} /></li>)}
        </ul>
      </div>
    </div>
  );
}

/* ───────── a wall of pattern tiles that keep turning, one at a time. Hover one to spin it. ───────── */
const PAL = [
  ['#7b2d3b', '#f2d4d1'], ['#e9a57e', '#fdf8f3'], ['#f0cf7e', '#7b2d3b'], ['#8fa98f', '#fdf8f3'],
  ['#fdf8f3', '#c97b84'], ['#c97b84', '#fdf8f3'], ['#3a1d23', '#f0cf7e'], ['#f7dccb', '#7b2d3b'],
];
function Motif({ m, c }) {
  const [bg, fg] = c;
  const shapes = {
    arch: <path d="M20 100V55a30 30 0 0 1 60 0v45z" fill={fg} />,
    quarter: <><path d="M0 0h50a50 50 0 0 1-50 50z" fill={fg} /><path d="M100 100H50a50 50 0 0 1 50-50z" fill={fg} /></>,
    flower: <>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="50" cy="28" rx="13" ry="20" fill={fg} transform={`rotate(${r} 50 50)`} />)}<circle cx="50" cy="50" r="10" fill={bg} /></>,
    half: <><path d="M0 50a50 50 0 0 1 100 0z" fill={fg} /><circle cx="50" cy="75" r="12" fill={fg} /></>,
    note: <><ellipse cx="38" cy="70" rx="15" ry="11" fill={fg} transform="rotate(-20 38 70)" /><rect x="49" y="20" width="7" height="50" rx="3.5" fill={fg} /><path d="M56 20c14 4 20 12 18 24-3-8-9-12-18-14z" fill={fg} /></>,
    star: <path d="M50 8c4 30 12 38 42 42-30 4-38 12-42 42-4-30-12-38-42-42 30-4 38-12 42-42z" fill={fg} />,
    dots: <>{[22, 50, 78].map((x) => [22, 50, 78].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill={fg} />))}</>,
    wave: <path d="M0 40q25-25 50 0t50 0v20q-25 25-50 0t-50 0z" fill={fg} />,
  };
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill={bg} />
      {shapes[m]}
    </svg>
  );
}
const MOTIFS = ['arch', 'quarter', 'flower', 'half', 'note', 'star', 'dots', 'wave'];
function Tiles() {
  const N = 12;
  const [tiles, setTiles] = useState(() => Array.from({ length: N }, (_, i) => ({ m: MOTIFS[(i * 3) % MOTIFS.length], c: (i * 5) % PAL.length, r: (i % 4) * 90 })));
  const turn = (i) => setTiles((ts) => ts.map((t, k) => (k === i ? { m: MOTIFS[(MOTIFS.indexOf(t.m) + 1 + ((k * 7) % 3)) % MOTIFS.length], c: (t.c + 3) % PAL.length, r: t.r + 90 } : t)));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let k = 0;
    const order = [0, 5, 10, 7, 2, 9, 4, 11, 6, 1, 8, 3];
    const id = setInterval(() => { turn(order[k % N]); k++; }, 900);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="tiles" aria-hidden="true">
      {tiles.map((t, i) => (
        <span key={i} className="tile" style={{ transform: `rotate(${t.r}deg)` }} onMouseEnter={() => turn(i)}>
          <Motif m={t.m} c={PAL[t.c]} />
        </span>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero-in">
        <div className="hero-design">
          <div className="hero-text">
            <Reveal as="p" className="hero-hi scribble">glad you’re here! <span aria-hidden="true">✿</span></Reveal>
            <Reveal as="h1" className="hero-title" delay={60}>I’m <span className="hero-name">Tushita Kaul</span></Reveal>
            <Reveal as="p" className="intro" delay={120}>
              A product designer with an engineer’s brain, making <span className="hl">AI</span> and <span className="hl hl2">enterprise tools</span> feel <span className="hl hl3">simple</span>.
            </Reveal>
            <Reveal delay={180}><Journey /></Reveal>
            <Reveal className="hero-ctas" delay={240}>
              <a href="#work" className="btn btn-dark" onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}>See my work <Arrow dir="down" /></a>
            </Reveal>
          </div>
          <Reveal className="hero-art" delay={200}><Tiles /></Reveal>
        </div>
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
  return (
    <div className={`wcard-wrap ${i % 2 ? 'flip' : ''}`} style={{ top: `calc(110px + ${i * 18}px)` }} data-wcard>
      <ProjectLink p={p} className={`wcard tone-${p.color}`} aria-label={`${p.title}: ${p.hook}`}>
        <span className="wcard-in">
          <span className="wcard-head">
            <span className="wcard-name"><i>{String(i + 1).padStart(2, '0')}</i>{p.title}</span>
            <span className="wcard-line"><Catchy text={p.hook} /></span>
            <span className="wcard-tags">{p.cardTags.map((t) => <span key={t}>{t}</span>)}</span>
            <span className="wcard-open">{p.comingSoon ? 'Take a peek' : 'Open project'} <Arrow /></span>
          </span>
          <span className="wcard-shot">
            {p.thumb ? <img src={asset(p.thumb)} alt="" loading={i < 2 ? 'eager' : 'lazy'} /> : <AccessCover />}
          </span>
        </span>
      </ProjectLink>
    </div>
  );
}

function Work() {
  const ref = useRef(null);
  // As the next card slides up over this one, this one eases back a little.
  useEffect(() => {
    const cards = Array.from(ref.current.querySelectorAll('[data-wcard]'));
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cards.forEach((c, k) => {
          const next = cards[k + 1];
          if (!next) return c.style.setProperty('--k', 0);
          const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
          c.style.setProperty('--k', Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height)).toFixed(3));
        });
      });
    };
    // Every card matches the tallest one, so a card with a shorter headline isn't smaller.
    const inner = cards.map((c) => c.querySelector('.wcard-in'));
    const level = () => {
      inner.forEach((el) => { el.style.minHeight = ''; });
      const h = Math.max(...inner.map((el) => el.offsetHeight));
      inner.forEach((el) => { el.style.minHeight = `${Math.ceil(h)}px`; });
      on();
    };
    level();
    const ro = new ResizeObserver(() => level());
    ro.observe(ref.current.parentElement);
    if (document.fonts) document.fonts.ready.then(level);
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); ro.disconnect(); };
  }, []);
  return (
    <section id="work" className="wrap sec work" aria-labelledby="work-title">
      <Reveal className="sec-head work-head">
        <p className="scribble">a few things I’ve made</p>
        <h2 id="work-title" className="h2">My work</h2>
      </Reveal>
      <div className="wgrid" ref={ref}>
        {projects.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>
    </section>
  );
}

const FEAT_MS = 4500;

function Featured() {
  const n = featured.length;
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);   // reduced motion: stays put, dots still work
  const [held, setHeld] = useState(false);       // hovered or focused, so it waits
  const [seen, setSeen] = useState(false);       // only runs while on screen
  const [cycle, setCycle] = useState(0);         // restarts the timer after a manual move
  const act = useRef(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(track.current);
    return () => io.disconnect();
  }, []);

  // Keep the dots in step when someone swipes or scrolls the track themselves.
  useEffect(() => {
    const el = track.current;
    let t = 0;
    const on = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        let i = Math.round(el.scrollLeft / el.clientWidth);
        if (i >= n) { el.scrollTo({ left: 0, behavior: 'instant' }); i = 0; }
        if (i !== act.current) { act.current = i; setActive(i); setCycle((c) => c + 1); }
      }, 90);
    };
    el.addEventListener('scroll', on, { passive: true });
    return () => { el.removeEventListener('scroll', on); clearTimeout(t); };
  }, []);

  const go = (i) => {
    const el = track.current;
    const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    // From the last story, keep moving forward onto a copy of the first, then quietly reset.
    const k = i === n ? 0 : (i + n) % n;
    el.scrollTo({ left: (i === n ? n : k) * el.clientWidth, behavior });
    act.current = k;
    setActive(k);
    setCycle((c) => c + 1);
  };

  const running = !paused && !held && seen;

  return (
    <section id="featured" className="wrap sec" aria-labelledby="feat-title">
      <Reveal className="sec-head">
        <p className="scribble">in the news-ish</p>
        <h2 id="feat-title" className="h2">Where my work has <span className="s">shown up</span>.</h2>
      </Reveal>
      <Reveal>
        <div
          className="fc"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured stories"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); } }}
        >
          <div className="fc-track" ref={track} aria-live={running ? 'off' : 'polite'}>
            {[...featured, featured[0]].map((f, i) => {
              const off = i !== active && !(i === n && active === 0);
              const body = (
                <>
                  <div className={`fc-img ${f.square ? 'sq' : ''} ${f.thumb2 ? 'pair' : ''}`}>
                    {f.square && <img className="fc-blur" src={asset(f.thumb)} alt="" aria-hidden="true" />}
                    <img src={asset(f.thumb)} alt="" loading="lazy" draggable="false" />
                    {f.thumb2 && (
                      <>
                        <span className="fc-tag a">LinkedIn</span>
                        <span className="fc-second"><img src={asset(f.thumb2)} alt="" loading="lazy" draggable="false" /><span className="fc-tag b">Instagram</span></span>
                      </>
                    )}
                  </div>
                  <div className="fc-text">
                    <span className="fc-n">{String((i % n) + 1).padStart(2, '0')}</span>
                    <span className="feat-src">{f.source} · {f.date}</span>
                    <h3>{f.title}</h3>
                    <p>{f.note}</p>
                    {f.links ? (
                      <span className="fc-links">
                        {f.links.map((l) => (
                          <a key={l.href} className="fc-go" href={l.href} target="_blank" rel="noreferrer" tabIndex={off ? -1 : 0}>{l.label} <Arrow dir="up-right" /></a>
                        ))}
                      </span>
                    ) : (
                      <span className="fc-go">{f.square ? 'See the post' : 'Read the article'} <Arrow dir="up-right" /></span>
                    )}
                  </div>
                </>
              );
              const common = {
                className: `fc-slide t${(i % n) % 4} ${off ? '' : 'on'} ${f.links ? 'multi' : ''}`,
                role: 'group',
                'aria-roledescription': 'slide',
                'aria-label': `${(i % n) + 1} of ${n}: ${f.title}`,
                'aria-hidden': i !== active,
              };
              const key = i === n ? 'loop' : f.href;
              return f.links
                ? <div key={key} {...common}>{body}</div>
                : <a key={key} {...common} href={f.href} target="_blank" rel="noreferrer" tabIndex={i === active ? 0 : -1}>{body}</a>;
            })}
            ))}
          </div>
          <div className="fc-bar">
            <div className="fc-dots">
              {featured.map((f, i) => (
                <button
                  key={f.href}
                  className={`fc-dot ${i === active ? 'on' : ''}`}
                  onClick={() => go(i)}
                  aria-label={`Show story ${i + 1}: ${f.title}`}
                  aria-current={i === active ? 'true' : undefined}
                >
                  {i === active && (
                    <i
                      key={cycle}
                      style={{ animationDuration: `${FEAT_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                      onAnimationEnd={() => go(active + 1)}
                    />
                  )}
                </button>
              ))}
            </div>
            <span className="fc-count" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          </div>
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
    </>
  );
}
