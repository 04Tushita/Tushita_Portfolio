import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';
import { Arrow, LocalTime, Reveal } from './ui';

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 240 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${hidden ? 'nav-hidden' : ''} ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="logo" aria-label="Tushita Kaul, home">
          <span className="logo-mark">tk</span>
          <span className="logo-name">Tushita Kaul</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <Link to="/#work" className={pathname === '/' || pathname.startsWith('/work') ? 'active' : ''}>Work</Link>
          <Link to="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="nav-cta">
            Resume <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <Reveal className="kicker">Encore</Reveal>
        <Reveal as="h2" className="footer-title" delay={80}>
          Let’s design something people <em>trust.</em>
        </Reveal>
        <Reveal className="footer-actions" delay={160}>
          <a href={`mailto:${profile.email}`} className="btn btn-dark">
            Say hello <Arrow />
          </a>
          <button type="button" className="btn btn-ghost" onClick={copy}>
            {copied ? 'Copied to clipboard ✓' : profile.email}
          </button>
        </Reveal>

        <div className="footer-bottom">
          <div className="footer-links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="u-link">
                {l.label} <Arrow size={12} />
              </a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer" className="u-link">
              Resume <Arrow size={12} />
            </a>
          </div>
          <p className="footer-meta">
            © {new Date().getFullYear()} {profile.name} · Raleigh, NC · <LocalTime timeZone={profile.timezone} />
          </p>
        </div>
      </div>
    </footer>
  );
}
