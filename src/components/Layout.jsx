import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile, badge, featured } from '../data/profile';
import { projects } from '../data/projects';
import { Arrow, Reveal } from './ui';
import Logo from './Logo';
import { asset } from '../lib/asset';

export const openBadge = () => window.dispatchEvent(new Event('open-badge'));

/* Link to a project: SpecSight is its own full interactive page, the rest are routes. */
export function ProjectLink({ p, children, ...rest }) {
  if (p.external) return <a href={asset(p.external)} {...rest}>{children}</a>;
  return <Link to={`/work/${p.id}`} {...rest}>{children}</Link>;
}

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
  const work = projects.filter((p) => !p.comingSoon);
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
  const { pathname } = useLocation();
  const onCase = pathname.startsWith('/work/');
  // On the home page, jump to the section directly (a link to the same #hash would do nothing).
  const goTo = (e, id) => {
    const el = pathname === '/' && document.getElementById(id);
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
        setSec(f && f.top < mid && f.bottom > 0 ? 'featured' : w && w.top < mid && w.bottom > mid ? 'work' : '');
      } else setSec(pathname === '/about' ? 'about' : '');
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
  useEffect(() => {
    const el = links.current?.querySelector(`[data-k="${sec}"]`);
    setInd(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  }, [sec]);

  return (
    <>
      {!onCase && (
        <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${glass ? 'is-glass' : ''}`}>
          <div className="nav-row" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`); }}>
            <Link to="/" className="nav-id" aria-label="Tushita Kaul, home">
              <Logo size={36} />
              <span className="nav-id-text"><b>Tushita Kaul</b><small>Product &amp; UX Designer</small></span>
            </Link>
            <nav className="nav-links" aria-label="Primary" ref={links}>
              <span className="nav-ind" style={ind ? { transform: `translateX(${ind.x}px)`, width: ind.w, opacity: 1 } : { opacity: 0 }} />
              <Link to="/#work" data-k="work" className={`${sec === 'work' ? 'on' : ''}`} onClick={(e) => goTo(e, 'work')}>Work</Link>
              <Link to="/#featured" data-k="featured" className={`${sec === 'featured' ? 'on' : ''} hide-sm`} onClick={(e) => goTo(e, 'featured')}>Featured</Link>
              <Link to="/about" data-k="about" className={`${sec === 'about' ? 'on' : ''}`}>About</Link>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="hide-sm">Resume <Arrow dir="up-right" size={12} /></a>
            </nav>
            <div className="nav-right">
              <button className="nav-cta" onClick={() => setOpen(true)}>
                <span className="nav-env" aria-hidden="true"><svg viewBox="0 0 22 18" width="22" height="18"><rect x="1" y="2" width="20" height="14" rx="3" fill="#fdf8f3" stroke="#7b2d3b" strokeWidth="1.4" /><path d="M2.5 4.5l8.5 6 8.5-6" fill="none" stroke="#7b2d3b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg><i /></span>
                <span>Hiring? Open my note</span>
              </button>
            </div>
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
              <button className="btn btn-ghost light" onClick={openBadge}><span className="nav-env sm" aria-hidden="true"><svg viewBox="0 0 22 18" width="22" height="18"><rect x="1" y="2" width="20" height="14" rx="3" fill="#fdf8f3" stroke="#7b2d3b" strokeWidth="1.4" /><path d="M2.5 4.5l8.5 6 8.5-6" fill="none" stroke="#7b2d3b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg><i /></span> Open my note</button>
            </div>
          </Reveal>
          <Reveal className="foot-post-wrap" delay={150}>
            <button className="foot-post" onClick={openBadge} aria-label="Open my note">
              <span className="fpo-card">
                <span className="fpo-stamp" aria-hidden="true"><b>tk</b><small>✿ ✿ ✿</small></span>
                <span className="fpo-mark" aria-hidden="true"><svg viewBox="0 0 120 60" width="120" height="60"><circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" strokeWidth="1.2" /><text x="30" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor" fontFamily="JetBrains Mono, monospace">HI!</text><path d="M58 18c8-6 14 6 22 0s14 6 22 0 M58 30c8-6 14 6 22 0s14 6 22 0 M58 42c8-6 14 6 22 0s14 6 22 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
                <span className="fpo-msg" aria-hidden="true">a little note,<br />just for you <span>♡</span></span>
                <span className="fpo-to" aria-hidden="true"><span>to: you</span><i /><i /><i /></span>
                <span className="fpo-open">Open me <Arrow size={12} /></span>
              </span>
            </button>
          </Reveal>
        </div>
        <div className="footer-bottom">
          <div className="footer-links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="u-link">{l.label} <Arrow dir="up-right" size={12} /></a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer" className="u-link">Resume <Arrow dir="up-right" size={12} /></a>
          </div>
          <p className="footer-meta">© {new Date().getFullYear()} Tushita Kaul</p>
        </div>
      </div>
    </footer>
  );
}
