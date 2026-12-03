import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProject, projects } from '../data/projects';
import { profile } from '../data/profile';
import { Arrow, Placeholder, Reveal } from '../components/ui';

/* ───────────── content blocks ───────────── */

function Features({ items }) {
  const [active, setActive] = useState(0);
  const f = items[active];
  return (
    <div className="features">
      <ol className="feature-list" role="tablist">
        {items.map((it, i) => (
          <li key={it.title}>
            <button
              role="tab"
              aria-selected={i === active}
              className={i === active ? 'active' : ''}
              onClick={() => setActive(i)}
            >
              {it.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="feature-panel" key={active}>
        {f.src && <Placeholder label={f.title} src={f.src} ratio="16/10" />}
        <span className="feature-num">Feature {active + 1} of {items.length}</span>
        <h4>{f.title}</h4>
        <p>{f.text}</p>
      </div>
    </div>
  );
}

function Block({ b }) {
  switch (b.t) {
    case 'p':
      return <p className="cs-p">{b.text}</p>;
    case 'lead':
      return <p className="cs-lead">{b.text}</p>;
    case 'h3':
      return <h3 className="cs-h3">{b.text}</h3>;
    case 'quote':
      return (
        <figure className="cs-quote">
          {b.label && <figcaption>{b.label}</figcaption>}
          <blockquote>{b.text}</blockquote>
        </figure>
      );
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul';
      return (
        <L className={`cs-list ${b.ordered ? 'ordered' : ''}`}>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </L>
      );
    }
    case 'cards':
      return (
        <div className="cs-cards">
          {b.items.map((c) => (
            <div key={c.title} className="cs-card">
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      );
    case 'table':
      return (
        <div className="cs-table" role="table">
          <div className="cs-tr head" role="row">
            {b.head.map((h) => (
              <span key={h} role="columnheader">{h}</span>
            ))}
          </div>
          {b.rows.map((r) => (
            <div key={r[0]} className="cs-tr" role="row">
              <span role="cell" className="strong">{r[0]}</span>
              <span role="cell">{r[1]}</span>
            </div>
          ))}
        </div>
      );
    case 'img':
      if (!b.src) return null; // images are added later; nothing shows until then
      return (
        <figure className="cs-figure wide">
          <Placeholder label={b.label} src={b.src} ratio={b.ratio} />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'gallery':
      if (!b.items.some((it) => it.src)) return null;
      return (
        <div className={`cs-gallery wide cols-${b.cols || 3}`}>
          {b.items.filter((it) => it.src).map((it) => (
            <figure key={it.label}>
              <Placeholder label={it.label} src={it.src} ratio={b.ratio || '4/3'} />
              {it.caption && <figcaption>{it.caption}</figcaption>}
            </figure>
          ))}
        </div>
      );
    case 'features':
      return <Features items={b.items} />;
    case 'flow':
      return (
        <div className="cs-flow">
          {b.items.map((it, i) => (
            <React.Fragment key={it}>
              <div className="flow-step">
                {it}
              </div>
              {i < b.items.length - 1 && <span className="flow-arrow" aria-hidden="true"><Arrow dir="right" /></span>}
            </React.Fragment>
          ))}
        </div>
      );
    case 'method':
      return (
        <article className="cs-method">
          <header>
            <span className="method-n">Method {Number(b.n)}</span>
            <h3>{b.title}</h3>
          </header>
          <dl>
            <div><dt>Approach</dt><dd>{b.approach}</dd></div>
            <div><dt>What we did</dt><dd>{b.method}</dd></div>
            <div><dt>Outcome</dt><dd>{b.outcome}</dd></div>
          </dl>
          {b.src && <Placeholder label={b.img} src={b.src} ratio="16/9" />}
        </article>
      );
    case 'priority':
      return (
        <div className="cs-priority">
          {b.items.map((g) => (
            <div key={g.level} className={`prio prio-${g.level.toLowerCase()}`}>
              <span>{g.level} priority</span>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
}

const hasContent = (b) =>
  b.t === 'img' ? !!b.src : b.t === 'gallery' ? b.items.some((it) => it.src) : true;

/* ───────────── table of contents with scroll-spy ───────────── */

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids.join('|')]);
  return active;
}

function Progress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

/* ───────────── page ───────────── */

function Header({ project }) {
  return (
    <header className="cs-header container">
      <Reveal>
        <Link to="/#work" className="back u-link"><Arrow dir="left" /> All work</Link>
      </Reveal>
      <Reveal as="ul" className="tags" delay={60}>
        {project.tags.map((t) => <li key={t}>{t}</li>)}
      </Reveal>
      <Reveal as="h1" className="cs-title" delay={120}>{project.title}</Reveal>
      <Reveal as="p" className="cs-tagline" delay={180}>{project.tagline}</Reveal>
    </header>
  );
}

function NextProject({ current }) {
  const list = projects.filter((p) => !p.comingSoon || p.id === current.id);
  const i = list.findIndex((p) => p.id === current.id);
  const next = list[(i + 1) % list.length];
  if (!next || next.id === current.id) return null;
  return (
    <section className="container next">
      <Link to={`/work/${next.id}`} className="next-link">
        <span className="label">Next project</span>
        <span className="next-title">{next.title} <Arrow dir="right" size={28} /></span>
        <span className="next-tag">{next.tagline}</span>
      </Link>
    </section>
  );
}

function ComingSoon({ project }) {
  return (
    <>
      <Header project={project} />
      <section className="container">
        <Reveal className="soon-note">
          <span className="label">Case study in progress</span>
          <p>{project.summary}</p>
          <p className="muted">The full write-up is on its way. Want a walkthrough before then?</p>
          <a href={`mailto:${profile.email}?subject=SpecSight walkthrough`} className="btn btn-dark">
            Ask me about it <Arrow />
          </a>
        </Reveal>
      </section>
      <NextProject current={project} />
    </>
  );
}

export default function CaseStudy() {
  const { id } = useParams();
  const project = getProject(id);
  const ids = project?.sections?.map((s) => s.id) || [];
  const active = useScrollSpy(ids);

  useEffect(() => {
    if (project) document.title = `${project.title} · Tushita Kaul`;
    return () => (document.title = 'Tushita Kaul · Product & Experience Designer');
  }, [project]);

  if (!project) return <Navigate to="/" replace />;
  if (project.comingSoon) return <ComingSoon project={project} />;

  return (
    <article className="cs">
      <Progress />
      <Header project={project} />

      <section className="container">
        <Reveal className="cs-meta">
          {Object.entries(project.meta).map(([k, v]) => (
            <div key={k}>
              <span className="label">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </Reveal>
        {project.cover && (
          <Reveal delay={100}>
            <Placeholder className="cover" label={project.title} src={project.cover} ratio="16/8" />
          </Reveal>
        )}
        <Reveal className="tldr" delay={80}>
          <span className="tldr-label">The short version</span>
          <div className="tldr-grid">
            {Object.entries(project.tldr).map(([k, v]) => (
              <div key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="container cs-layout">
        <aside className="toc" aria-label="On this page">
          <span className="label">On this page</span>
          <ul>
            {project.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={active === s.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="cs-body">
          {project.sections.map((s, si) => (
            <section key={s.id} id={s.id} className="cs-section">
              <Reveal as="h2" className="cs-h2">{s.title}</Reveal>
              {s.blocks.filter(hasContent).map((b, bi) => (
                <Reveal key={bi} className={`cs-block cs-${b.t}`}>
                  <Block b={b} />
                </Reveal>
              ))}
            </section>
          ))}
        </div>
      </div>

      <NextProject current={project} />
    </article>
  );
}
