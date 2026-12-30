import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile, badge, featured } from '../data/profile';
import { projects } from '../data/projects';
import { Arrow, Reveal } from './ui';
import Logo from './Logo';
import { asset } from '../lib/asset';

const SOCIAL_ICONS = {"LinkedIn": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1.9 2.1 2.6V16\"/></svg>", "GitHub": "<svg viewBox=\"0 0 24 24\"><path d=\"M9 19c-4 1.3-4-2-6-2.5M15 21v-3.4a3 3 0 00-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 00-1.3-3.2 4.3 4.3 0 00-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 00-6 0C6.5 2.6 5.5 2.9 5.5 2.9a4.3 4.3 0 00-.1 3.2A4.6 4.6 0 004 9.3c0 4.6 2.8 5.6 5.5 6a3 3 0 00-.8 2.2V21\"/></svg>", "Behance": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 6.5h5.2c1.8 0 3 1 3 2.6 0 1.1-.6 1.9-1.6 2.2 1.4.3 2.1 1.3 2.1 2.6 0 2-1.4 3.1-3.6 3.1H3zM3 11.3h5M15 8h5M14.2 13.4h6.6c.1-2.6-1.2-4.3-3.4-4.3s-3.5 1.6-3.5 3.9 1.4 3.9 3.6 3.9c1.6 0 2.7-.8 3.1-2.1\"/></svg>", "Resume": "<svg viewBox=\"0 0 24 24\"><path d=\"M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6M9 9h2\"/></svg>"};

export const openBadge = () => window.dispatchEvent(new Event('open-badge'));

/* Link to a project: SpecSight is its own full interactive page, the rest are routes. */
export function ProjectLink({ p, children, ...rest }) {
  if (p.external) return <a href={asset(p.external)} {...rest}>{children}</a>;
  return <Link to={`/work/${p.id}`} {...rest}>{children}</Link>;
}

/* A hand of project cards in the footer. Each one opens its project. */

export function CopyEmail({ className = 'btn btn-ghost' }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      }}
    >
      {copied ? 'Email copied ✓' : profile.email}
    </button>
  );
}

/* ───────── a note for recruiters: an envelope that opens into a short letter ───────── */
function Badge({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [open]);
  if (!open) return null;
  const work = projects.filter((p) => !p.comingSoon && !p.group);
  return (
    <div className="note-layer" role="dialog" aria-modal="true" aria-label="A note from Tushita for recruiters" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="note-close" onClick={onClose} aria-label="Close the note">×</button>
      <div className="note-stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="env" aria-hidden="true">
          <span className="env-back" />
          <span className="env-pocket" />
          <span className="env-flap" />
          <span className="env-seal"><Logo size={26} /></span>
        </div>
        <article className="letter">
          <span className="stamp" aria-hidden="true"><Logo size={30} /><i>Hello!</i></span>
          <p className="letter-hi">Dear hiring team,</p>
          <p className="letter-p">{badge.pitch}</p>
          <p className="letter-p"><b>I’m looking for:</b> {badge.lookingFor}</p>
          <dl className="letter-facts">
            {badge.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <h3 className="letter-h">Start with these</h3>
          <ul className="letter-work">
            {work.map((p) => (
              <li key={p.id}>
                <ProjectLink p={p} onClick={onClose}>
                  <b>{p.title}</b><span>{p.hook}</span><Arrow />
                </ProjectLink>
              </li>
            ))}
          </ul>
          <h3 className="letter-h">Featured by NC State</h3>
          <ul className="letter-feat">
            {featured.map((f) => <li key={f.href}><a href={f.href} target="_blank" rel="noreferrer">{f.source} <Arrow dir="up-right" size={12} /></a></li>)}
          </ul>
          <div className="letter-actions">
            <a className="btn btn-dark" href={profile.resume} target="_blank" rel="noreferrer">Resume <Arrow dir="up-right" /></a>
            <CopyEmail className="btn btn-ghost" />
            <a className="btn btn-ghost" href={profile.links[0].href} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <p className="letter-sign">Warmly,<br /><span>Tushita</span> <i aria-hidden="true">♡</i></p>
        </article>
      </div>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [glass, setGlass] = useState(false);
  const [prog, setProg] = useState(0);
  const [sec, setSec] = useState('');
  const [ind, setInd] = useState(null);
  const links = useRef(null);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const onCase = pathname.startsWith('/work/');
  // The logo and Home always land on the top of the home page.
  const goHome = (e) => {
    if (pathname !== '/') return;
    e.preventDefault();
    if (hash) navigate('/', { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  // On the home page, jump to the section directly (a link to the same #hash would do nothing).
  const goTo = (e, id) => {
    const el = (id === 'featured' ? pathname === '/about' : pathname === '/') && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
  };

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const h = document.documentElement;
      last = y;
      setGlass(y > 24);
      setProg(y / Math.max(1, h.scrollHeight - h.clientHeight));
      if (pathname === '/') {
        const mid = window.innerHeight * 0.4;
        const f = document.getElementById('featured')?.getBoundingClientRect();
        const w = document.getElementById('work')?.getBoundingClientRect();
        setSec(f && f.top < mid && f.bottom > mid ? 'featured' : w && w.top < mid && w.bottom > mid ? 'work' : w && w.top >= mid ? 'home' : '');
      } else if (pathname === '/about') {
        const f = document.getElementById('featured')?.getBoundingClientRect();
        setSec(f && f.top < window.innerHeight * 0.4 && f.bottom > window.innerHeight * 0.4 ? 'featured' : 'about');
      } else setSec('');
    };
    const o = () => setOpen(true);
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('open-badge', o);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('open-badge', o);
    };
  }, [pathname]);
  useEffect(() => setOpen(false), [pathname]);
  // Measure the highlight from the link itself (left, top, width, height), and again whenever sizes or fonts change.
  const first = useRef(true);
  useLayoutEffect(() => {
    const place = () => {
      const el = links.current?.querySelector(`[data-k="${sec}"]`);
      setInd(el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null);
    };
    place();
    const ro = window.ResizeObserver && links.current ? new ResizeObserver(place) : null;
    if (ro) ro.observe(links.current);
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    const t = setTimeout(() => { first.current = false; }, 60);
    return () => { ro?.disconnect(); window.removeEventListener('resize', place); clearTimeout(t); };
  }, [sec, onCase]);

  return (
    <>
      {!onCase && (
        <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${glass ? 'is-glass' : ''}`}>
          <div className="nav-row" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`); }}>
            <Link to="/" className="nav-id" aria-label="Tushita Kaul, home" onClick={goHome}>
              <Logo size={50} />
            </Link>
            <nav className="nav-links" aria-label="Primary" ref={links}>
              <span className={`nav-ind ${first.current ? 'still' : ''}`} style={ind ? { transform: `translateX(${ind.x}px)`, top: ind.y, width: ind.w, height: ind.h, opacity: 1 } : { opacity: 0 }} />
              <Link to="/" data-k="home" className={sec === 'home' ? 'on' : ''} onClick={goHome}><span className="nl" data-label="Home">Home</span></Link>
              <Link to="/#work" data-k="work" className={`${sec === 'work' ? 'on' : ''}`} onClick={(e) => goTo(e, 'work')}><span className="nl" data-label="Work">Work</span></Link>
              <Link to="/about" data-k="about" className={`${sec === 'about' ? 'on' : ''}`}><span className="nl" data-label="About">About</span></Link>
              <Link to="/about#featured" data-k="featured" className={`${sec === 'featured' ? 'on' : ''}`} onClick={(e) => goTo(e, 'featured')}><span className="nl" data-label="Featured">Featured</span></Link>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="hide-sm">Resume <Arrow dir="up-right" size={12} /></a>
              <a href={`mailto:${profile.email}`} className="nav-talk" aria-label="Drop an email"><span className="t-lg">Drop an email!</span><span className="t-sm">Email</span></a>
            </nav>
          </div>
          <div className="nav-prog" style={{ transform: `scaleX(${prog})` }} />
        </header>
      )}
      <Badge open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="foot-card">
          <span className="foot-peek" aria-hidden="true"><span className="fp-arch" /><span className="fp-face"><i /><i /><b /></span><span className="fp-hand" /></span>
          <Reveal className="foot-top">
            <p className="scribble light">say hi!</p>
            <h2 className="footer-title">Have a project or idea in mind? <span className="s">Let’s talk.</span></h2>
            <p className="footer-lede">I’m looking for my first full-time product design role. If your team builds tools for complex work, I’d love to chat.</p>
            <div className="footer-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-light">Email me <Arrow /></a>
              <CopyEmail className="btn btn-ghost light" />
            </div>
          </Reveal>
          <ul className="foot-social" aria-label="Find me online">
            {[...profile.links, { label: 'Resume', href: profile.resume }].map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer"><span aria-hidden="true" dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[l.label] || '' }} />{l.label}<em aria-hidden="true">↗</em></a></li>
            ))}
          </ul>
        </div>
        <div className="footer-bottom">
          <p className="footer-meta">© {new Date().getFullYear()} Tushita Kaul</p>
        </div>
      </div>
    </footer>
  );
}
