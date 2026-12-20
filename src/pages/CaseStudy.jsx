import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProject, projects } from '../data/projects';
import { Arrow, Clip, CountUp, Img, Reveal } from '../components/ui';
import Logo from '../components/Logo';
import { ProjectLink } from '../components/Layout';
import { featured } from '../data/profile';
import { AccessCover } from './Home';
import { asset } from '../lib/asset';
import { CaseHero, JourneyExplorer, NeedsMap, Kiosk } from './caseParts';
import { Line, Immersive, MagicSliders, Sounds, DriveVideo, Exhibit, PersonaCard, KeyRules, Segments, Staircase, Insights } from './showcase';
import { sketchStages } from '../data/merlinSketches';

/* Features: the screen stays pinned while each feature scrolls past and takes its turn. */
function Features({ items }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.k))),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const f = items[active];
  return (
    <div className="story">
      <div className="story-steps">
        {items.map((it, i) => (
          <div key={it.title} className={`story-step ${i === active ? 'on' : ''}`} data-k={i} ref={(el) => (refs.current[i] = el)}>
            <span className="story-n">Feature {String(i + 1).padStart(2, '0')}</span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            <div className="story-inline">{it.video && <div className="vid"><Clip src={it.video} /></div>}</div>
          </div>
        ))}
      </div>
      <div className="story-stage" aria-hidden="true">
        <div className="device">
          <div className="device-screen">{f.video && <Clip key={f.video} src={f.video} />}</div>
          <div className="device-base" />
        </div>
        <div className="story-dots">{items.map((it, i) => <span key={it.title} className={i === active ? 'on' : i < active ? 'past' : ''} />)}</div>
      </div>
    </div>
  );
}

/* Numbered points that light up one at a time as you scroll past them. */
function Points({ items }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.k))),
      { rootMargin: '-40% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <ol className="points">
      {items.map((it, i) => (
        <li key={i} data-k={i} ref={(el) => (refs.current[i] = el)} className={i === active ? 'on' : ''} onMouseEnter={() => setActive(i)}>
          <span className="pt-n">[{i + 1}]</span>
          {it.title && <b>{it.title}</b>}
          <span className="pt-t">{it.text}</span>
        </li>
      ))}
    </ol>
  );
}

function SubProjects({ items }) {
  const [active, setActive] = useState(0);
  const sp = items[active];
  return (
    <div className="subp">
      <div className="subp-tabs" role="tablist">
        {items.map((it, i) => (
          <button key={it.name} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>{it.name}
          </button>
        ))}
      </div>
      <div className="subp-card" key={active}>
        <span className="subp-label">{sp.label}</span>
        <h3>{sp.name}</h3>
        <dl>
          <div><dt>The barrier</dt><dd>{sp.problem}</dd></div>
          <div><dt>What I did</dt><dd>{sp.approach}</dd></div>
          <div><dt>What changed</dt><dd>{sp.outcome}</dd></div>
        </dl>
      </div>
    </div>
  );
}

function Carousel({ items, caption, wide }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const go = (n) => {
    const el = ref.current;
    const k = Math.max(0, Math.min(items.length - 1, n));
    const c = el.children[k];
    el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
    setI(k);
  };
  useEffect(() => {
    const el = ref.current;
    let t = 0;
    const on = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0, d = 1e9;
        Array.from(el.children).forEach((c, k) => {
          const dd = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
          if (dd < d) { d = dd; best = k; }
        });
        setI(best);
      }, 80);
    };
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);
  return (
    <figure className={`cs-carousel ${wide ? 'wide' : ''}`}>
      <div className="cc-track" ref={ref}>
        {items.map((it, k) => (
          <div key={it.src} className={`cc-slide ${k === i ? 'on' : ''}`}><Img src={it.src} caption={it.caption || caption} /></div>
        ))}
      </div>
      <div className="cc-controls">
        <button className="round-btn" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous"><Arrow dir="left" /></button>
        <span className="cc-count">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
        <button className="round-btn" onClick={() => go(i + 1)} disabled={i === items.length - 1} aria-label="Next"><Arrow /></button>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Themes({ items }) {
  const [a, setA] = useState(0);
  return (
    <div className="cs-themes">
      <p className="cs-mini">Meta-themes &amp; core-themes · pick a meta-theme</p>
      <div className="th-row">
        <div className="th-metas" role="tablist">
          {items.map((t, k) => (
            <button key={t.name} role="tab" aria-selected={a === k} className={a === k ? 'on' : ''} onClick={() => setA(k)}>
              <span className="th-n">{k + 1}</span>{t.name}
            </button>
          ))}
        </div>
        <svg className="th-lines" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
          {items[a].core.map((_, k, arr) => {
            const y0 = 50 + a * 100, y1 = (300 / arr.length) * (k + 0.5);
            return <path key={`${a}-${k}`} d={`M0 ${y0} C 50 ${y0}, 50 ${y1}, 100 ${y1}`} />;
          })}
        </svg>
        <ul className="th-cores" key={a}>
          {items[a].core.map((c, k) => <li key={c} style={{ animationDelay: `${k * 90}ms` }}><span>Core theme</span>{c}</li>)}
        </ul>
      </div>
    </div>
  );
}

function Selves({ items }) {
  const [a, setA] = useState(0);
  return (
    <div className="cs-selves">
      <p className="cs-mini">Our cards included · tap one</p>
      <div className="sv-row">
        {items.map((c, k) => (
          <button key={c.text} className={`sv ${a === k ? 'on' : ''}`} onClick={() => setA(k)} onMouseEnter={() => setA(k)}>
            <b>{c.text}</b>
            <span>{c.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* Her findings chart, revealed column by column: needs → today's spaces → solutions. */
function MethodPart({ x }) {
  if (typeof x === 'string') return <p>{x}</p>;
  if (x.list) { const L = x.ordered ? 'ol' : 'ul'; return <L className={`m-list ${x.ordered ? 'ordered' : ''}`}>{x.list.map((it) => <li key={it}>{it}</li>)}</L>; }
  if (x.chips) return <ul className="m-chips">{x.chips.map((c) => <li key={c}>“{c}”</li>)}</ul>;
  return <div className="m-kv"><b>{x.k}</b><p>{x.v}</p></div>;
}

function Method({ b }) {
  return (
    <article className="cs-method">
      <header className="m-head">
        <span className="m-n">Method {String(b.n).padStart(2, '0')}</span>
        <h3>{b.title}</h3>
      </header>
      <div className="m-grid">
        <div className="m-text">
          <div className="m-part"><h4>Research Approach</h4><p>{b.approach}</p></div>
          <div className="m-part"><h4>Method</h4>{b.method.map((x, k) => <MethodPart key={k} x={x} />)}</div>
          {b.selves && <Selves items={b.selves} />}
          {b.outcome && <div className="m-part m-outcome"><h4>Outcome</h4><p>{b.outcome}</p></div>}
          {b.limits && (
            <div className="m-part m-limits"><h4>Limitations</h4><ul>{b.limits.map((x) => <li key={x}>{x}</li>)}</ul></div>
          )}
        </div>
        <div className="m-media">
          {b.imgs.map((src) => <Img key={src} src={src} caption={b.title} />)}
        </div>
      </div>
    </article>
  );
}

function Block({ b }) {
  switch (b.t) {
    case 'p': return <p className="cs-p">{b.text}</p>;
    case 'lead': return <p className="cs-lead">{b.text}</p>;
    case 'h3': return <h3 className="cs-h3">{b.text}</h3>;
    case 'credit': return <p className="cs-credit">✿ {b.text}</p>;
    case 'quote':
      return (
        <figure className={`cs-quote ${b.text.length > 220 ? 'long' : ''}`}>
          <figcaption>{b.label}</figcaption>
          <blockquote>“{b.text}”</blockquote>
        </figure>
      );
    case 'persona':
      return (
        <div className="cs-persona">
          <div className="persona-av" aria-hidden="true">A</div>
          <div><h3>{b.name}</h3><p>{b.text}</p></div>
        </div>
      );
    case 'goals':
      return (
        <ol className="cs-goals">
          {b.items.map((g, k) => <li key={g}><span>Goal {k + 1}</span>{g}</li>)}
        </ol>
      );
    case 'list': {
      if (b.ordered) return <Points items={b.items.map((text) => ({ text }))} />;
      const L = b.ordered ? 'ol' : 'ul';
      return <L className={`cs-list ${b.ordered ? 'ordered' : ''}`}>{b.items.map((it) => <li key={it}>{it}</li>)}</L>;
    }
    case 'cards':
      if (!b.items.some((c) => c.kicker)) return <Points items={b.items} />;
      return (
        <div className="cs-cards">
          {b.items.map((c, k) => (
            <div key={c.title} className="cs-card">
              {b.numbered && <span className="cs-card-n">{String(k + 1).padStart(2, '0')}</span>}
              {c.kicker && <span className="cs-card-k">{c.kicker}</span>}
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      );
    case 'stats':
      return (
        <div className="cs-stats">
          {b.items.map(([n, l]) => <div key={l}><b><CountUp value={n} /></b><span>{l}</span></div>)}
        </div>
      );
    case 'table':
      return (
        <div className="cs-table">
          <div className="cs-tr head">{b.head.map((h) => <span key={h}>{h}</span>)}</div>
          {b.rows.map((r) => (
            <div key={r[0]} className="cs-tr"><b>{r[0]}</b><span>{r[1]}</span></div>
          ))}
        </div>
      );
    case 'img':
      return (
        <figure className="cs-fig">
          <Img src={b.src} caption={b.caption} />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'video':
      return (
        <figure className="cs-fig">
          <div className="vid"><Clip src={b.src} /></div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'embed':
      return (
        <figure className="cs-fig cs-embed">
          <div className="embed-box">
            <iframe src={b.src} title={b.title} allow="autoplay; fullscreen" allowFullScreen loading="lazy" />
          </div>
          <figcaption><a className="u-link" href={b.href} target="_blank" rel="noreferrer">Open the video in a new tab <Arrow dir="up-right" size={12} /></a></figcaption>
        </figure>
      );
    case 'gallery':
      return (
        <figure className="cs-gal-wrap">
          <div className={`cs-gallery cols-${b.cols || 2}`}>
            {b.items.map((it, k) => (
              <figure key={it.src || it.video || k} className="cs-fig">
                {it.video ? <div className="vid"><Clip src={it.video} /></div> : <Img src={it.src} caption={it.caption || b.caption} />}
                {it.caption && <figcaption>{it.caption}</figcaption>}
              </figure>
            ))}
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'carousel': return <Carousel items={b.items} caption={b.caption} wide={b.wide} />;
    case 'features': return <Immersive items={b.items} />;
    case 'film': return <Line sets={[{ key: 'all', items: b.frames }]} label={b.label} tall={b.tall} />;
    case 'line': return <Line sets={b.sets} label={b.label} fidelity={b.fidelity} tall={b.tall} dark={b.dark} initial={b.initial} />;
    case 'magic': return <MagicSliders base={b.base} text={b.text} />;
    case 'sounds': return <Sounds groups={b.groups} />;
    case 'kiosk': return <Kiosk video={b.video} />;
    case 'exhibit': return <Exhibit items={b.items} />;
    case 'avideo': return (
      <figure className="dvid">
        <div className="dvid-box"><video src={asset(b.src)} poster={asset(b.src.replace(/\.mp4$/, '-poster.jpg'))} controls playsInline preload="metadata" /></div>
        <figcaption>{b.title}</figcaption>
      </figure>
    );
    case 'persona2': return <PersonaCard b={b} />;
    case 'keys': return <KeyRules rows={b.rows} title={b.title} />;
    case 'segments': return <Segments groups={b.groups} photo={b.photo} photoCaption={b.photoCaption} />;
    case 'stairs': return <Staircase phases={b.phases} steps={b.steps} />;
    case 'insights': return <Insights rows={b.rows} />;
    case 'drive': return <DriveVideo id={b.id} poster={b.poster} title={b.title} />;
    case 'links': return (
      <div className="doors">
        {b.ids.map((id, k) => {
          const x = getProject(id);
          return (
            <ProjectLink key={id} p={x} className={`door tone-${x.color}`} style={{ '--k': k }}>
              <span className="door-img"><img src={asset(x.thumb)} alt="" loading="lazy" /></span>
              <span className="door-n">Project {String(k + 1).padStart(2, '0')}</span>
              <b className="door-title">{x.title}</b>
              <span className="door-text">{x.summary}</span>
              <span className="door-go">Read the case study <Arrow /></span>
            </ProjectLink>
          );
        })}
      </div>
    );
    case 'swatches': return (
      <div className="swat">
        {b.items.map((it) => (
          <figure key={it.fg + it.bg} className="swat-item">
            <div className="swat-chip" style={{ background: it.bg, color: it.fg }} aria-hidden="true"><span>Aa</span><small>Sample text</small></div>
            <figcaption>
              <span className="swat-ratio">{it.ratio} : 1 <em>Fails AA (4.5 : 1)</em></span>
              <b>{it.title}</b>
              <p>{it.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    );
    case 'photos': return (
      <div className={`trip n${Math.min(b.items.length, 4)}`}>
        {b.items.map((it, k) => (
          <figure key={it.src} className={`trip-${k}`}>
            <Img src={it.src} alt={it.alt} />
            {it.caption && <figcaption>{it.caption}</figcaption>}
          </figure>
        ))}
      </div>
    );
    case 'subprojects': return <SubProjects items={b.project.subprojects} />;
    case 'themes': return <Themes items={b.items} />;
    case 'findingsviz': return <NeedsMap src={b.src} />;
    case 'sketches': return <PeopleSketches />;
    case 'journey': return <JourneyExplorer caption={b.caption} />;
    case 'flow':
      return (
        <div className="cs-flow">
          {b.items.map((it, k) => (
            <React.Fragment key={it}>
              <div className="flow-step"><span className="num">{k + 1}</span>{it}</div>
              {k < b.items.length - 1 && <span className="flow-arrow" aria-hidden="true"><Arrow /></span>}
            </React.Fragment>
          ))}
        </div>
      );
    case 'method': return <Method b={b} />;
    case 'priority':
      return (
        <div className="cs-priority">
          {b.items.map((g) => (
            <div key={g.level} className={`prio prio-${g.level.toLowerCase()}`}>
              <span className="prio-tag">{g.level} priority</span>
              <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      );
    default: return null;
  }
}

const BAR = 132; // height of the fixed case bar + chapter strip

/* Which chapter is on screen: the last one whose top has passed under the bar. Paused while jumping. */
function useScrollSpy(ids) {
  const [active, setActive] = useState('top');
  const lock = useRef(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (Date.now() < lock.current) return;
        let cur = 'top';
        ids.forEach((id) => {
          const el = document.getElementById(id);
          if (el && id !== 'top' && el.getBoundingClientRect().top < BAR + 80) cur = id;
        });
        setActive(cur);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [ids.join('|')]);
  // Jump straight to a chapter. Images above it can still be loading and push it down,
  // so the position is corrected a few times unless the reader starts scrolling.
  const jump = (id) => {
    setActive(id);
    lock.current = Date.now() + 2600;
    const root = document.documentElement;
    // the site scrolls smoothly; a jump must not (some browsers animate every correction, so the page glides back and forth)
    root.style.scrollBehavior = 'auto';
    let cancelled = false;
    let ro = null;
    // a trackpad keeps gliding for a moment after a swipe; swallow that leftover glide so it can't drag the page off the section
    const quietUntil = Date.now() + 900;
    const wheel = (e) => { if (Date.now() < quietUntil) { e.preventDefault(); return; } stop(); };
    const end = () => { cancelled = true; ro?.disconnect(); root.style.scrollBehavior = ''; window.removeEventListener('wheel', wheel); window.removeEventListener('touchstart', stop); window.removeEventListener('keydown', stop); };
    const stop = () => end();
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    window.addEventListener('keydown', stop, { once: true });
    const go = () => {
      if (cancelled) return;
      const el = id === 'top' ? null : document.getElementById(id);
      const y = Math.max(0, el ? Math.round(el.getBoundingClientRect().top + window.scrollY - BAR + 4) : 0);
      // only move when the target really drifted (pictures above it finished loading)
      if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
    };
    go();
    // load every picture above the target first, so nothing moves after the jump
    const target = id === 'top' ? null : document.getElementById(id);
    if (target) document.querySelectorAll('img[loading="lazy"]').forEach((im) => { if (im.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING) im.loading = 'eager'; });
    if (window.ResizeObserver) { ro = new ResizeObserver(() => requestAnimationFrame(go)); ro.observe(document.body); }
    [150, 600, 1400].forEach((ms) => setTimeout(go, ms));
    setTimeout(end, 2600);
    const sec = document.getElementById(id);
    if (sec) { sec.classList.remove('just-jumped'); void sec.offsetWidth; sec.classList.add('just-jumped'); }
  };
  return [active, jump];
}

/* The case bar: project on top, every chapter visible underneath, one click away. */
function CaseBar({ p, active: spy, jump }) {
  let active = spy;
  const strip = useRef(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const [prog, setProg] = useState(0);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(null);
  const [panel, setPanel] = useState(false);
  const panelRef = useRef(null);
  const panelBtn = useRef(null);
  const items = [{ id: 'top', nav: 'Intro' }, ...p.sections.filter((x) => !x.sub)];
  const cur = p.sections.find((x) => x.id === active);
  if (cur && cur.parent) active = cur.parent;
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setProg(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    const close = (e) => { if (!e.target.closest('.cbar-more')) setMenu(false); if (!e.target.closest('.cbar-drop') && !e.target.closest('.strip-caret')) setDrop(null); };
    document.addEventListener('click', close);
    return () => { window.removeEventListener('scroll', on); document.removeEventListener('click', close); };
  }, []);
  // close the More work menu and chapter dropdowns once the page scrolls, so they never end up over the footer
  useEffect(() => {
    if (!menu && !drop) return undefined;
    const y0 = window.scrollY;
    const on = () => { if (Math.abs(window.scrollY - y0) > 40) { setMenu(false); setDrop(null); } };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [menu, drop]);
  useEffect(() => {
    const place = () => {
      const el = strip.current?.querySelector(`[data-id="${active}"]`);
      if (!el) return;
      setInd({ x: el.offsetLeft, w: el.offsetWidth });
      const n = strip.current;
      if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: el.offsetLeft - n.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);
  const ai = items.findIndex((x) => x.id === active);
  // Side panel (tablets and phones): lock the page behind it, close on Escape, keep focus inside.
  useEffect(() => {
    if (!panel) return undefined;
    const h = document.documentElement;
    const y = window.scrollY;
    h.classList.add('panel-open');
    panelRef.current?.querySelector('.cpanel-close')?.focus();
    const key = (e) => {
      if (e.key === 'Escape') setPanel(false);
      if (e.key === 'Tab' && panelRef.current) {
        const f = [...panelRef.current.querySelectorAll('button, a')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); h.classList.remove('panel-open'); if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: 'instant' }); };
  }, [panel]);
  const go = (id) => {
    setPanel(false);
    requestAnimationFrame(() => { jump(id); panelBtn.current?.focus({ preventScroll: true }); });
  };
  const curItem = items[Math.max(0, ai)] || items[0];
  const subNow = cur && cur.parent ? cur : null;
  return (
    <header className="cbar">
      <div className="cbar-top">
        <Link to="/" className="cbar-brand" aria-label="Tushita Kaul, home">
          <span className="cbar-back" aria-hidden="true"><Arrow dir="left" size={15} /></span>
          <Logo size={30} />
          <span className="cbar-name">{p.title}</span>
        </Link>
        <div className="cbar-more">
          <button className="cbar-cta" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>
            More work <span aria-hidden="true">▾</span>
          </button>
          {menu && (
            <ul className="cbar-menu work">
              {projects.filter((x) => x.id !== p.id && !x.group).map((x) => (
                <li key={x.id}>
                  <ProjectLink p={x} onClick={() => setMenu(false)}>
                    {x.thumb ? <img src={asset(x.thumb)} alt="" /> : <span className="cbar-menu-ph" />}
                    <span><b>{x.title}</b><i>{x.type}</i></span>
                  </ProjectLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <nav className="cbar-strip" ref={strip} aria-label="Chapters">
        <span className="strip-ind" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} aria-hidden="true" />
        {items.map((s, k) => {
          const subs = p.sections.filter((x) => x.parent === s.id);
          return (
            <a key={s.id} href={`#${s.id}`} data-id={s.id} className={`${s.id === active ? 'on' : ''} ${k < ai ? 'past' : ''} ${subs.length ? 'has-drop' : ''}`}
              onClick={(e) => { e.preventDefault(); if (subs.length && e.target.closest('.strip-caret')) { const r = e.currentTarget.getBoundingClientRect(); setDrop(drop && drop.id === s.id ? null : { id: s.id, x: r.left, subs }); return; } setDrop(null); jump(s.id); }} title={s.title || 'Introduction'}>
              {s.nav}
              {subs.length > 0 && <span className="strip-caret" role="button" aria-label={`Sections in ${s.nav}`} aria-expanded={drop?.id === s.id}>▾</span>}
            </a>
          );
        })}
      </nav>
      <button ref={panelBtn} type="button" className="cbar-sec" onClick={() => setPanel(true)} aria-haspopup="dialog" aria-expanded={panel}>
        <span className="cbar-sec-ic" aria-hidden="true"><i /><i /><i /></span>
        <span className="cbar-sec-now"><b>{curItem.nav}</b>{subNow && <em>{subNow.title}</em>}</span>
        <span className="cbar-sec-n">{Math.max(1, ai + 1)} / {items.length}</span>
      </button>
      {panel && createPortal(
        <div className="cpanel-layer" onClick={(e) => { if (e.target === e.currentTarget) setPanel(false); }}>
          <aside className="cpanel" ref={panelRef} role="dialog" aria-modal="true" aria-label={`Sections of ${p.title}`}>
            <div className="cpanel-head">
              <div><small>Sections</small><b>{p.title}</b></div>
              <button type="button" className="cpanel-close" onClick={() => setPanel(false)} aria-label="Close sections">×</button>
            </div>
            <div className="cpanel-prog"><span style={{ transform: `scaleX(${prog})` }} /></div>
            <ol className="cpanel-list">
              {items.map((s, k) => {
                const subs = p.sections.filter((x) => x.parent === s.id);
                return (
                  <li key={s.id} className={`${s.id === active ? 'on' : ''} ${k < ai ? 'past' : ''}`}>
                    <a href={`#${s.id}`} aria-current={s.id === active ? 'location' : undefined} onClick={(e) => { e.preventDefault(); go(s.id); }}>
                      <i>{String(k).padStart(2, '0')}</i><span>{s.nav}</span>
                    </a>
                    {subs.length > 0 && (
                      <ul>
                        {subs.map((x) => (
                          <li key={x.id} className={x.id === spy ? 'on' : ''}>
                            <a href={`#${x.id}`} aria-current={x.id === spy ? 'location' : undefined} onClick={(e) => { e.preventDefault(); go(x.id); }}><i>{x.num}</i><span>{x.title}</span></a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>,
        document.body,
      )}
      {drop && (
        <ul className="cbar-drop" style={{ left: Math.max(12, Math.min(drop.x, window.innerWidth - 332)) }}>
          {drop.subs.map((x) => (
            <li key={x.id}><a href={`#${x.id}`} onClick={(e) => { e.preventDefault(); setDrop(null); jump(x.id); }}><i>{x.num}</i>{x.title}</a></li>
          ))}
        </ul>
      )}
      <div className="cbar-prog" style={{ transform: `scaleX(${prog})` }} />
    </header>
  );
}

/* Merlin's sketches, round by round, split by who drew them. Tushita's own sketches open first and glow. */
const WHO = { mia: 'Mia', me: 'Tushita (me)', sean: 'Sean' };
function PeopleSketches() {
  const [r1, r2, r3] = sketchStages;
  const frames = (concepts, setLabel) => concepts.flatMap((c) => c.sketches.map((k) => ({
    src: k.src, ar: k.ar || 1.4, paper: true, kicker: setLabel, title: c.name, text: k.caption && !(c.name || '').includes(k.caption) ? k.caption : undefined,
    note: c.pain ? c.pain.replace(/^Pain Point\s*-\s*/i, '') : undefined,
  })));
  const setOf = (stage, id) => stage.sets.find((x) => x.id === id);
  const rounds = [
    { label: r1.label, note: r1.note, sets: [
      { key: 'mia', label: WHO.mia, items: frames(setOf(r1, 'a').concepts, 'Mia’s hand sketches') },
      { key: 'me', label: WHO.me, me: true, items: frames(setOf(r1, 'c').concepts, 'My wireframe sketches') },
      { key: 'sean', label: WHO.sean, items: frames(setOf(r1, 'b').concepts, 'Sean’s annotated storyboards') },
    ] },
    { label: r2.label, note: r2.note, sets: [
      { key: 'mia', label: WHO.mia, items: frames([r2.sets[0].concepts[1]], 'Mia’s concept') },
      { key: 'me', label: WHO.me, me: true, items: frames([r2.sets[0].concepts[0]], 'My concept') },
      { key: 'sean', label: WHO.sean, items: frames([r2.sets[0].concepts[2]], 'Sean’s concept') },
    ] },
    { label: r3.label, note: r3.note, sets: [
      { key: 'mia', label: WHO.mia, items: frames([r3.sets[0].concepts[0]], 'Mia’s variation') },
      { key: 'me', label: WHO.me, me: true, items: frames([r3.sets[0].concepts[1]], 'My variation') },
    ] },
  ];
  return (
    <div className="rounds2">
      {rounds.map((r, k) => (
        <section key={r.label}>
          <div className="round-h"><span>Round {k + 1}</span><h4>{r.label}</h4></div>
          <Line sets={r.sets} initial="me" label={`${r.label} by`} />
        </section>
      ))}
    </div>
  );
}

function Next({ current }) {
  const i = projects.findIndex((p) => p.id === current.id);
  const next = projects[(i + 1) % projects.length];
  return (
    <section className="wrap next">
      <ProjectLink p={next} className={`next-card tone-${next.color}`}>
        <div>
          <span className="eyebrow">Next project</span>
          <span className="next-title">{next.title}</span>
          <span className="next-hook">{next.hook}</span>
        </div>
        <div className="next-img">{next.thumb ? <img src={asset(next.thumb)} alt="" loading="lazy" /> : <AccessCover />}</div>
        <span className="next-arrow"><Arrow size={22} /></span>
      </ProjectLink>
    </section>
  );
}

const WIDE = new Set(['links', 'swatches', 'photos', 'film', 'line', 'magic', 'img', 'video', 'gallery', 'carousel', 'features', 'method', 'findingsviz', 'themes', 'embed', 'subprojects', 'table', 'priority', 'persona', 'goals', 'flow', 'credit', 'sketches', 'journey', 'kiosk', 'sounds', 'drive', 'persona2', 'keys', 'segments', 'stairs', 'insights', 'exhibit', 'avideo']);
const isWide = (b) => WIDE.has(b.t) || (b.t === 'cards' && b.items.some((c) => c.kicker));

/* The opening of one project inside a page that holds several. */
function Landing({ s, subs = [] }) {
  const q = s.landing;
  const box = useRef(null);
  const go = (id) => (e) => { e.preventDefault(); if (box.current) box.current.open = false; const el = document.getElementById(id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 118, behavior: 'smooth' }); };
  return (
    <section id={s.id} className={`cs-sec land tone-${q.color}`}>
      <div className="land-in">
        <Reveal className="land-text">
          <span className="land-n">Project {String(s.n).padStart(2, '0')}</span>
          <h2>{q.title}</h2>
          <p className="land-hook">{q.hook}</p>
          <p className="land-sum">{q.summary}</p>
          <dl className="land-meta">
            {Object.entries(q.meta || {}).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </Reveal>
        <Reveal className="land-pic"><img src={asset(q.thumb)} alt="" /></Reveal>
      </div>
    </section>
  );
}

/* A chapter: the heading sits beside the writing; pictures and interactive pieces get the full width. */
function Chapter({ s, i, p }) {
  if (s.landing) return <Landing s={s} subs={p.sections.filter((x) => x.parent === s.id)} />;
  const groups = [];
  s.blocks.forEach((b) => {
    const wide = isWide(b);
    const last = groups[groups.length - 1];
    if (!wide && last && !last.wide) last.blocks.push(b);
    else groups.push({ wide, blocks: [b] });
  });
  const head = (
    <Reveal className="cs-sec-head">
      <span className="cs-sec-n">{s.num || String(i + 1).padStart(2, '0')} · {s.nav}</span>
      <h2>{s.title}</h2>
    </Reveal>
  );
  const firstNarrow = groups.length && !groups[0].wide;
  return (
    <section id={s.id} className={`cs-sec ${s.tone ? `tone-${s.tone} toned` : ''}`}>
      {!firstNarrow && <div className="cs-row solo">{head}</div>}
      {groups.map((g, gi) =>
        g.wide ? (
          <div key={gi} className="cs-wide">
            {g.blocks.map((b, bi) => <Reveal key={bi} className={`cs-block b-${b.t}`}><Block b={{ ...b, project: p }} /></Reveal>)}
          </div>
        ) : (
          <div key={gi} className="cs-row">
            <div className="cs-row-l">{gi === 0 && head}</div>
            <div className="cs-row-r">
              {g.blocks.map((b, bi) => <Reveal key={bi} className={`cs-block b-${b.t}`}><Block b={{ ...b, project: p }} /></Reveal>)}
            </div>
          </div>
        )
      )}
    </section>
  );
}

// Browser tab names for each case study
const TAB_NAME = { specsight: 'SpecSight', merlin: 'Merlin', 'silent-wings': 'Reviving the Silent Wings', 'design-library': 'Design Library Research', accessibility: 'Accessibility' };

export default function CaseStudy() {
  const { id } = useParams();
  const project = getProject(id);
  const ids = project?.sections ? ['top', ...project.sections.map((sec) => sec.id)] : [];
  const [active, jump] = useScrollSpy(ids);

  useEffect(() => {
    if (project?.external) window.location.replace(asset(project.external));
    if (project) document.title = `Case study: ${TAB_NAME[project.id] || project.title}`;
    return () => { document.title = 'Tushita Kaul · Product & UX Designer'; };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;
  if (project.external) return <div className="redirecting">Opening {project.title}…</div>;
  const p = project;
  const features = featured.filter((f) => f.project === p.id);

  return (
    <article className={`cs tone-${p.color}`}>
      <CaseBar p={p} active={active} jump={jump} />
      <CaseHero p={p} cover={p.cover ? <img src={asset(p.cover)} alt="" /> : <AccessCover />} />
      <div className="wrap cs-hero">
        <div className="cs-intro">
          <Reveal as="p" className="cs-sum">{p.summary}</Reveal>
          <Reveal as="dl" className="cs-meta">
            {Object.entries(p.meta).map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </Reveal>
        </div>
        {features.length > 0 && (
          <Reveal className="cs-featured-list">
            {features.map((f) => (
              <a key={f.href} className="cs-featured" href={f.href} target="_blank" rel="noreferrer">
                <img src={asset(f.thumb)} alt="" className="cs-featured-img" />
                <span className="cs-featured-badge">Featured</span>
                <span className="cs-featured-text"><b>{f.source.split(' · ')[0]}</b> {f.caseLabel || 'wrote about this project'}: “{f.title}”</span>
                <span className="cs-featured-go">{f.links ? 'See the LinkedIn post' : 'Read it'} <Arrow dir="up-right" /></span>
              </a>
            ))}
          </Reveal>
        )}
      </div>

      <div className="wrap cs-body">
        {p.sections.map((s, i) => <Chapter key={s.id} s={s} i={i} p={p} />)}
      </div>

      <Next current={p} />
    </article>
  );
}
