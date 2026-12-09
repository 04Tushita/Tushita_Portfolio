import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile, badge } from '../data/profile';
import { projects } from '../data/projects';
import { Arrow, LocalTime, Reveal } from './ui';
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

/* ───────── the recruiter badge: drops down on a lanyard, flip it for the details ───────── */
function Badge({ open, onClose }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    if (!open) return setFlipped(false);
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open]);
  if (!open) return null;
  return (
    <div className="badge-layer" role="dialog" aria-modal="true" aria-label="Tushita’s badge: the 30-second version">
      <div className="badge-scrim" onClick={onClose} />
      <div className="badge-drop">
        <div className="lanyard" aria-hidden="true"><span /><span /></div>
        <div className={`badge ${flipped ? 'is-flipped' : ''}`}>
          <div className="badge-inner">
            {/* front */}
            <section className="badge-face badge-front" aria-hidden={flipped}>
              <div className="badge-clip" aria-hidden="true" />
              <div className="badge-head">
                <Logo size={30} />
                <span>Hello, my name is</span>
              </div>
              <div className="badge-body">
                <div className="badge-avatar" aria-hidden="true">TK</div>
                <h2>Tushita Kaul</h2>
                <p className="badge-role">{profile.role}</p>
                <p className="badge-status"><i className="dot" /> {profile.availability} · {profile.location}</p>
                <ul className="badge-tags">
                  {badge.strengths.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
              <button className="badge-flip" onClick={() => setFlipped(true)}>Flip for the 30-second version <Arrow /></button>
            </section>
            {/* back */}
            <section className="badge-face badge-back" aria-hidden={!flipped}>
              <div className="badge-clip" aria-hidden="true" />
              <p className="badge-look"><b>Looking for</b>{badge.lookingFor}</p>
              <dl className="badge-facts">
                {badge.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <p className="badge-sub">Start with</p>
              <div className="badge-work">
                {projects.filter((p) => !p.comingSoon).map((p) => (
                  <ProjectLink key={p.id} p={p} onClick={onClose}>{p.title} <Arrow dir="up-right" size={12} /></ProjectLink>
                ))}
              </div>
              <div className="badge-actions">
                <a className="btn btn-dark sm" href={profile.resume} target="_blank" rel="noreferrer">Resume <Arrow dir="up-right" /></a>
                <CopyEmail className="btn btn-ghost sm" />
              </div>
              <button className="badge-flip" onClick={() => setFlipped(false)}><Arrow dir="left" /> Flip back</button>
            </section>
          </div>
        </div>
        <button className="badge-close" onClick={onClose} aria-label="Put the badge back">×</button>
      </div>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const onCase = pathname.startsWith('/work/');

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    const o = () => setOpen(true);
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('open-badge', o);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('open-badge', o);
    };
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {!onCase && (
        <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
          <div className="nav-bar">
            <Link to="/" className="nav-logo" aria-label="Tushita Kaul, home">
              <Logo size={34} />
              <span className="nav-name">Tushita Kaul</span>
            </Link>
            <nav className="nav-links" aria-label="Primary">
              <Link to="/#work" className={pathname === '/' ? 'active' : ''}>Work</Link>
              <Link to="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="hide-sm">Resume</a>
            </nav>
            <button className="nav-cta" onClick={() => setOpen(true)}>
              <span className="nav-cta-ic" aria-hidden="true" />
              <span><span className="hide-sm">Hiring? </span>Grab my badge</span>
            </button>
          </div>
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
        <Reveal className="footer-top">
          <span className="eyebrow light">Say hello</span>
          <h2 className="footer-title">Let’s make something people <em>trust</em>.</h2>
          <p className="footer-lede">I’m looking for my first full-time product design role. If your team builds tools for complex work, I’d love to hear from you.</p>
          <div className="footer-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-light">Email me <Arrow /></a>
            <CopyEmail className="btn btn-ghost light" />
            <button className="btn btn-ghost light" onClick={openBadge}>Grab my badge</button>
          </div>
        </Reveal>
        <div className="footer-bottom">
          <div className="footer-links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="u-link">{l.label} <Arrow dir="up-right" size={12} /></a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer" className="u-link">Resume <Arrow dir="up-right" size={12} /></a>
          </div>
          <p className="footer-meta">© {new Date().getFullYear()} Tushita Kaul · Raleigh, NC · <LocalTime timeZone={profile.timezone} /></p>
        </div>
      </div>
    </footer>
  );
}
