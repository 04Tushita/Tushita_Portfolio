import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile, quickView } from '../data/profile';
import { projects } from '../data/projects';
import { Arrow, LocalTime, Reveal } from './ui';

export const openQuickView = () => window.dispatchEvent(new Event('open-quickview'));

function CopyEmail({ className = 'btn btn-ghost' }) {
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
      {copied ? 'Copied ✓' : profile.email}
    </button>
  );
}

function QuickView({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open]);
  return (
    <div className={`qv ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="qv-scrim" onClick={onClose} />
      <aside className="qv-panel" role="dialog" aria-modal="true" aria-label="The 30-second version">
        <div className="qv-top">
          <span className="eyebrow light">For recruiters</span>
          <button className="qv-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <h2 className="qv-title">The 30-second version</h2>
        <p className="qv-look"><b>Looking for:</b> {quickView.lookingFor}</p>
        <dl className="qv-rows">
          {quickView.rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <h3 className="qv-h">What I’m good at</h3>
        <ul className="qv-list">
          {quickView.strengths.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <h3 className="qv-h">Start with these</h3>
        <ul className="qv-work">
          {projects.map((p) => (
            <li key={p.id}>
              <Link to={`/work/${p.id}`} onClick={onClose}>
                <span><b>{p.title}</b><i>{p.type}</i></span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <div className="qv-actions">
          <a className="btn btn-accent" href={profile.resume} target="_blank" rel="noreferrer">Resume <Arrow dir="up-right" /></a>
          <CopyEmail className="btn btn-ghost light" />
        </div>
      </aside>
    </div>
  );
}

export function Nav() {
  const [qv, setQv] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    const open = () => setQv(true);
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('open-quickview', open);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('open-quickview', open);
    };
  }, []);
  useEffect(() => setQv(false), [pathname]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-bar">
          <Link to="/" className="nav-logo" aria-label="Tushita Kaul, home">
            <span className="nav-mark">tk</span>
            <span className="nav-name">Tushita Kaul</span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <Link to="/#work" className={pathname === '/' || pathname.startsWith('/work') ? 'active' : ''}>Work</Link>
            <Link to="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="hide-sm">Resume</a>
          </nav>
          <button className="nav-cta" onClick={() => setQv(true)}>
            <span className="hide-sm">Skimming?</span> 30-sec version
          </button>
        </div>
      </header>
      <QuickView open={qv} onClose={() => setQv(false)} />
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <Reveal className="eyebrow light">Say hello</Reveal>
        <Reveal as="h2" className="footer-title" delay={80}>
          Got a hard problem with people in it? <span className="hl">Let’s talk.</span>
        </Reveal>
        <Reveal className="footer-actions" delay={150}>
          <a href={`mailto:${profile.email}`} className="btn btn-accent">Email me <Arrow /></a>
          <CopyEmail className="btn btn-ghost light" />
        </Reveal>
        <div className="footer-bottom">
          <div className="footer-links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="u-link">{l.label} <Arrow dir="up-right" size={12} /></a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer" className="u-link">Resume <Arrow dir="up-right" size={12} /></a>
          </div>
          <p className="footer-meta">
            © {new Date().getFullYear()} Tushita Kaul · Raleigh, NC · <LocalTime timeZone={profile.timezone} />
          </p>
        </div>
      </div>
    </footer>
  );
}
