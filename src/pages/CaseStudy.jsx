import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProject, projects } from '../data/projects';
import { Arrow, Clip, CountUp, Img, Reveal } from '../components/ui';
import Logo from '../components/Logo';
import { ProjectLink } from '../components/Layout';
import { featured } from '../data/profile';
import { AccessCover } from './Home';
import { asset } from '../lib/asset';

function Features({ items }) {
  const [active, setActive] = useState(0);
  const f = items[active];
  return (
    <div className="features">
      <div className="feat-stage">
        {f.video && <Clip key={f.video} src={f.video} />}
      </div>
      <div className="feat-side">
        <ol className="feat-list" role="tablist" aria-label="Features">
          {items.map((it, i) => (
            <li key={it.title}>
              <button role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="feat-t">{it.title}</span>
              </button>
              {i === active && <p className="feat-text">{it.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </div>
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

function Block({ b }) {
  switch (b.t) {
    case 'p': return <p className="cs-p">{b.text}</p>;
    case 'lead': return <p className="cs-lead">{b.text}</p>;
    case 'h3': return <h3 className="cs-h3">{b.text}</h3>;
    case 'quote':
      return (
        <figure className="cs-quote">
          <figcaption>{b.label}</figcaption>
          <blockquote>{b.text}</blockquote>
        </figure>
      );
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul';
      return <L className={`cs-list ${b.ordered ? 'ordered' : ''}`}>{b.items.map((it) => <li key={it}>{it}</li>)}</L>;
    }
    case 'cards':
      return (
        <div className="cs-cards">
          {b.items.map((c, i) => (
            <div key={c.title} className={`cs-card sticky-${i % 4}`}>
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
    case 'gallery':
      return (
        <div className={`cs-gallery cols-${b.cols || 2}`}>
          {b.items.map((it, i) => (
            <figure key={it.src || it.video || i} className="cs-fig">
              {it.video ? <div className="vid"><Clip src={it.video} /></div> : <Img src={it.src} caption={it.caption} />}
              {it.caption && <figcaption>{it.caption}</figcaption>}
            </figure>
          ))}
        </div>
      );
    case 'features': return <Features items={b.items} />;
    case 'subprojects': return <SubProjects items={b.project.subprojects} />;
    case 'flow':
      return (
        <div className="cs-flow">
          {b.items.map((it, i) => (
            <React.Fragment key={it}>
              <div className="flow-step"><span className="num">{i + 1}</span>{it}</div>
              {i < b.items.length - 1 && <span className="flow-arrow" aria-hidden="true"><Arrow /></span>}
            </React.Fragment>
          ))}
        </div>
      );
    case 'method':
      return (
        <article className="cs-method">
          <div className="method-text">
            <span className="num">Method {String(b.n).padStart(2, '0')}</span>
            <h3>{b.title}</h3>
            <dl>
              <div><dt>What we did</dt><dd>{b.did}</dd></div>
              <div><dt>What it gave us</dt><dd>{b.learned}</dd></div>
            </dl>
          </div>
          <div className={`method-media ${b.src2 ? 'two' : ''}`}>
            {b.src && <Img src={b.src} caption={b.title} />}
            {b.src2 && <Img src={b.src2} caption={b.title} />}
          </div>
        </article>
      );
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

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids.join('|')]);
  return active;
}

/* The case-study bar: always visible, every chapter one click away, and the other projects in a menu. */
function CaseBar({ p, active }) {
  const nav = useRef(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const [prog, setProg] = useState(0);
  const [edges, setEdges] = useState({ l: false, r: false });
  const [menu, setMenu] = useState(false);
  const measure = () => {
    const el = nav.current;
    if (!el) return;
    setEdges({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setProg(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', measure);
    const el = nav.current;
    // a normal mouse wheel scrolls the chapter list sideways
    const wheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', wheel, { passive: false });
    el.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', measure);
      el.removeEventListener('wheel', wheel);
      el.removeEventListener('scroll', measure);
    };
  }, []);
  useEffect(() => {
    const el = nav.current?.querySelector(`[data-id="${active}"]`);
    if (!el) return;
    setInd({ x: el.offsetLeft, w: el.offsetWidth });
    const n = nav.current;
    n.scrollTo({ left: el.offsetLeft - n.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [active]);
  const nudge = (d) => nav.current.scrollBy({ left: d * nav.current.clientWidth * 0.6, behavior: 'smooth' });
  const jump = (id) => (id === 'top' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  return (
    <header className="cbar">
      <div className="cbar-in">
        <Link to="/#work" className="cbar-brand" aria-label="Back to all work">
          <span className="cbar-back" aria-hidden="true">←</span><Logo size={32} />
        </Link>
        <div className={`cbar-navwrap ${edges.l ? 'l' : ''} ${edges.r ? 'r' : ''}`}>
          <button className="cbar-arrow left" onClick={() => nudge(-1)} aria-label="Earlier chapters" tabIndex={edges.l ? 0 : -1}><Arrow dir="left" size={14} /></button>
          <nav className="cbar-nav" ref={nav} aria-label="Chapters">
            <span className="cbar-ind" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} />
            <a href="#top" data-id="top" className={active === 'top' ? 'on' : ''} onClick={(e) => { e.preventDefault(); jump('top'); }}>{p.title}</a>
            {p.sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} data-id={s.id} className={active === s.id ? 'on' : ''} onClick={(e) => { e.preventDefault(); jump(s.id); }}>
                <i>{String(i + 1).padStart(2, '0')}</i>{s.title}
              </a>
            ))}
          </nav>
          <button className="cbar-arrow right" onClick={() => nudge(1)} aria-label="Later chapters" tabIndex={edges.r ? 0 : -1}><Arrow size={14} /></button>
        </div>
        <div className="cbar-more">
          <button className="cbar-cta" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>More work <span aria-hidden="true">▾</span></button>
          {menu && (
            <ul className="cbar-menu" onMouseLeave={() => setMenu(false)}>
              {projects.filter((x) => x.id !== p.id).map((x) => (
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
        <div className="cbar-prog" style={{ transform: `scaleX(${prog})` }} />
      </div>
    </header>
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

export default function CaseStudy() {
  const { id } = useParams();
  const project = getProject(id);
  const ids = project?.sections ? ['top', ...project.sections.map((s) => s.id)] : [];
  const active = useScrollSpy(ids);

  useEffect(() => {
    if (project?.external) window.location.replace(asset(project.external));
    if (project) document.title = `${project.title} · Tushita Kaul`;
    return () => { document.title = 'Tushita Kaul · Product & UX Designer'; };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;
  if (project.external) return <div className="redirecting">Opening {project.title}…</div>;
  const p = project;
  const feature = featured.find((f) => f.project === p.id);

  return (
    <article className={`cs tone-${p.color}`}>
      <CaseBar p={p} active={active} />
      <header className="wrap cs-head" id="top">
        <Reveal className="cs-tags">
          <span className="pill tone">{p.type}</span>
          <span className="pill ghost">{p.year}</span>
          {p.comingSoon && <span className="pill ghost">Write-up in progress</span>}
        </Reveal>
        <Reveal as="h1" className="cs-title" delay={60}>{p.title}</Reveal>
        <Reveal as="p" className="cs-hook" delay={120}>{p.hook}</Reveal>
        <Reveal as="p" className="cs-sum" delay={170}>{p.summary}</Reveal>
      </header>

      <Reveal className="wrap cs-cover" delay={120}>
        <div className="cover-frame">
          {p.cover ? <Img src={p.cover} caption={p.title} /> : <AccessCover />}
        </div>
      </Reveal>

      <section className="wrap">
        <Reveal className="cs-meta">
          {Object.entries(p.meta).map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </Reveal>
        <Reveal className="glance">
          <span className="eyebrow light">At a glance</span>
          <div className="glance-grid">
            {Object.entries(p.glance).map(([k, v]) => (
              <div key={k}><h3>{k}</h3><p>{v}</p></div>
            ))}
          </div>
        </Reveal>
        {feature && (
          <Reveal>
            <a className="cs-featured" href={feature.href} target="_blank" rel="noreferrer">
              <img src={asset(feature.thumb)} alt="" className="cs-featured-img" />
              <span className="cs-featured-badge">Featured</span>
              <span className="cs-featured-text"><b>{feature.source}</b> wrote about this project: “{feature.title}”</span>
              <span className="cs-featured-go">Read it <Arrow dir="up-right" /></span>
            </a>
          </Reveal>
        )}
      </section>

      <div className="wrap cs-body">
        {p.sections.map((s, i) => (
          <section key={s.id} id={s.id} className="cs-sec">
            <Reveal className="cs-sec-head">
              <span className="cs-sec-n">{String(i + 1).padStart(2, '0')}</span>
              <h2>{s.title}</h2>
            </Reveal>
            {s.blocks.map((b, bi) => (
              <Reveal key={bi} className={`cs-block b-${b.t}`}><Block b={{ ...b, project: p }} /></Reveal>
            ))}
          </section>
        ))}
      </div>

      <Next current={p} />
    </article>
  );
}
