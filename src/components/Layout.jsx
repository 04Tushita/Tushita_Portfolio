import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile, badge, featured } from '../data/profile';
import { projects } from '../data/projects';
import { Arrow, Reveal } from './ui';
import Logo from './Logo';
import { asset } from '../lib/asset';

const SOCIAL_ICONS = {"LinkedIn": "<svg viewBox=\"0 0 38 38\"><rect width=\"38\" height=\"38\" rx=\"10\" fill=\"#0a66c2\"/><path fill=\"#fff\" d=\"M11 15h3.8v12H11zM12.9 9.2a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4zM17.2 15h3.6v1.7c.5-1 1.8-2 3.7-2 3.9 0 4.6 2.6 4.6 5.9V27h-3.8v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V27h-3.8z\"/></svg>", "GitHub": "<svg viewBox=\"0 0 38 38\"><rect width=\"38\" height=\"38\" rx=\"10\" fill=\"#24292f\"/><path fill=\"#fff\" d=\"M19 8.5a10.5 10.5 0 00-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-.9-.7.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.6-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 015.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10.5 10.5 0 0019 8.5z\"/></svg>", "Behance": "<svg viewBox=\"0 0 38 38\"><rect width=\"38\" height=\"38\" rx=\"10\" fill=\"#1769ff\"/><path fill=\"#fff\" d=\"M8 12.5h6.1c2.5 0 4 1.2 4 3.2 0 1.3-.7 2.2-1.8 2.6 1.5.4 2.4 1.5 2.4 3.1 0 2.4-1.8 3.8-4.6 3.8H8zm3 2.4v3h2.7c1 0 1.6-.5 1.6-1.5s-.6-1.5-1.6-1.5zm0 5.2v3.4h3c1.2 0 1.8-.6 1.8-1.7s-.7-1.7-1.9-1.7zM22 13.3h6.2v1.5H22zm3.2 2.6c2.9 0 4.6 2 4.4 5.3h-6.6c.1 1.5 1 2.3 2.3 2.3 1 0 1.6-.4 1.9-1.1h2.3c-.5 1.9-2.1 3.1-4.2 3.1-2.8 0-4.7-1.9-4.7-4.8s1.8-4.8 4.6-4.8zm-2.2 3.8h4.2c-.1-1.2-.9-1.9-2-1.9s-2 .7-2.2 1.9z\"/></svg>", "Resume": "<svg viewBox=\"0 0 38 38\"><rect width=\"38\" height=\"38\" rx=\"10\" fill=\"#7b2d3b\"/><path fill=\"#fdf8f3\" d=\"M12 8h10l6 6v16a2 2 0 01-2 2H12a2 2 0 01-2-2V10a2 2 0 012-2zm9 1.8V15h5.2z\"/><path stroke=\"#7b2d3b\" stroke-width=\"1.6\" stroke-linecap=\"round\" d=\"M14 19h10M14 23h10M14 27h6\"/></svg>"};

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
  const { pathname } = useLocation();
  const onCase = pathname.startsWith('/work/');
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
              <Logo size={50} />
            </Link>
            <nav className="nav-links" aria-label="Primary" ref={links}>
              <span className="nav-ind" style={ind ? { transform: `translateX(${ind.x}px)`, width: ind.w, opacity: 1 } : { opacity: 0 }} />
              <Link to="/#work" data-k="work" className={`${sec === 'work' ? 'on' : ''}`} onClick={(e) => goTo(e, 'work')}>Work</Link>
              <Link to="/about#featured" data-k="featured" className={`${sec === 'featured' ? 'on' : ''} hide-sm`} onClick={(e) => goTo(e, 'featured')}>Featured</Link>
              <Link to="/about" data-k="about" className={`${sec === 'about' ? 'on' : ''}`}>About</Link>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="hide-sm">Resume <Arrow dir="up-right" size={12} /></a>
            </nav>
            <div className="nav-right">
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
