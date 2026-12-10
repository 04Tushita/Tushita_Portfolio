import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile, badge, featured } from '../data/profile';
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

/* ───────── the recruiter badge: drops in on a lanyard, flip it for the overview ───────── */
function Badge({ open, onClose }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    if (!open) return setFlipped(false);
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
    <div className="badge-layer" role="dialog" aria-modal="true" aria-label="Tushita’s badge: the 30-second version" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="badge-close" onClick={onClose} aria-label="Close">×</button>
      <div className="badge-drop" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="lanyard" aria-hidden="true"><span /><span /></div>
        <div className={`badge ${flipped ? 'is-flipped' : ''}`}>
          <section className="badge-face badge-front" aria-hidden={flipped}>
            <div className="badge-head">
              <span className="badge-slot" aria-hidden="true" />
              <Logo size={34} />
              <span>Hello, my name is</span>
            </div>
            <div className="badge-body">
              <div className="badge-avatar" aria-hidden="true"><span>Photo</span></div>
              <h2>Tushita Kaul</h2>
              <p className="badge-role">{profile.role}</p>
              <p className="badge-status"><i className="dot" /> {profile.availability} · {profile.location}</p>
              <p className="badge-pitch">{badge.pitch}</p>
              <ul className="badge-tags">{badge.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <button className="badge-flip" onClick={() => setFlipped(true)}>Flip me for the 30-second version <Arrow /></button>
          </section>
          <section className="badge-face badge-back" aria-hidden={!flipped}>
            <div className="badge-back-head">
              <span className="badge-slot dark" aria-hidden="true" />
              <span className="eyebrow">The 30-second version</span>
              <h3>Looking for</h3>
              <p>{badge.lookingFor}</p>
            </div>
            <dl className="badge-facts">
              {badge.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <h3 className="badge-h">Start with these</h3>
            <ul className="badge-work">
              {work.map((p) => (
                <li key={p.id}>
                  <ProjectLink p={p} onClick={onClose}>
                    <b>{p.title}</b><span>{p.hook}</span><Arrow />
                  </ProjectLink>
                </li>
              ))}
            </ul>
            <h3 className="badge-h">Featured by NC State</h3>
            <ul className="badge-feat">
              {featured.map((f) => <li key={f.href}><a href={f.href} target="_blank" rel="noreferrer">{f.source} <Arrow dir="up-right" size={12} /></a></li>)}
            </ul>
            <div className="badge-actions">
              <a className="btn btn-dark" href={profile.resume} target="_blank" rel="noreferrer">Resume <Arrow dir="up-right" /></a>
              <CopyEmail className="btn btn-ghost" />
              <a className="btn btn-ghost" href={profile.links[0].href} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <button className="badge-flip back" onClick={() => setFlipped(false)}><Arrow dir="left" /> Flip back</button>
          </section>
        </div>
      </div>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [prog, setProg] = useState(0);
  const [sec, setSec] = useState('');
  const [ind, setInd] = useState(null);
  const links = useRef(null);
  const { pathname } = useLocation();
  const onCase = pathname.startsWith('/work/');

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const h = document.documentElement;
      last = y;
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
        <header className={`nav ${hidden && !open ? 'is-hidden' : ''}`}>
          <div className="nav-row">
            <Link to="/" className="nav-id" aria-label="Tushita Kaul, home">
              <Logo size={36} />
              <span className="nav-id-text"><b>Tushita Kaul</b><small>Product &amp; UX Designer</small></span>
            </Link>
            <nav className="nav-links" aria-label="Primary" ref={links}>
              <span className="nav-ind" style={ind ? { transform: `translateX(${ind.x}px)`, width: ind.w, opacity: 1 } : { opacity: 0 }} />
              <Link to="/#work" data-k="work" className={`${sec === 'work' ? 'on' : ''}`}>Work</Link>
              <Link to="/#featured" data-k="featured" className={`${sec === 'featured' ? 'on' : ''} hide-sm`}>Featured</Link>
              <Link to="/about" data-k="about" className={`${sec === 'about' ? 'on' : ''}`}>About</Link>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="hide-sm">Resume <Arrow dir="up-right" size={12} /></a>
            </nav>
            <div className="nav-right">
              <span className="nav-clock"><i className="dot" /> Raleigh · <LocalTime timeZone={profile.timezone} /></span>
              <button className="nav-cta" onClick={() => setOpen(true)}>
                <span className="nav-cta-ic" aria-hidden="true" />
                <span>Grab my badge</span>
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
        <Reveal className="footer-top">
          <span className="eyebrow light">Say hello</span>
          <h2 className="footer-title">Let’s make something people <span className="s">trust</span>.</h2>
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
