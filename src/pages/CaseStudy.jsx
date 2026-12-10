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
const VIZ_STEPS = [
  { label: 'Student needs', cut: 82, text: 'Six themes from our thematic analysis of student responses.' },
  { label: 'Today’s spaces', cut: 50, text: 'How well the study carrels, study tables and multipurpose room meet them. Red lines are poorly addressed, pink lines partially addressed.' },
  { label: 'Potential solutions', cut: 0, text: 'Lavender lines lead to the proposed or needed solution for each need.' },
];
function FindingsViz({ src }) {
  const ref = useRef(null);
  const [step, setStep] = useState(-1);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStep((s) => (s < 0 ? 0 : s)); io.disconnect(); } }, { threshold: 0.45 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || step < 0 || step >= VIZ_STEPS.length - 1) return;
    const t = setTimeout(() => setStep((s) => s + 1), 2600);
    return () => clearTimeout(t);
  }, [step, auto]);
  const cur = VIZ_STEPS[Math.max(0, step)];
  return (
    <figure className="cs-viz" ref={ref}>
      <div className="viz-steps" role="tablist" aria-label="Walk through the chart">
        {VIZ_STEPS.map((s, k) => (
          <button key={s.label} role="tab" aria-selected={k === step} className={k <= step ? (k === step ? 'on' : 'done') : ''} onClick={() => { setAuto(false); setStep(k); }}>
            <span className="num">{k + 1}</span>{s.label}
          </button>
        ))}
        <button className="viz-replay" onClick={() => { setAuto(true); setStep(0); }}>Replay ↺</button>
      </div>
      <div className="viz-stage">
        <Img src={src} caption="How student needs relate to the current library setup and potential improvements." />
        <span className="viz-mask" style={{ clipPath: `inset(0 0 0 ${100 - (step < 0 ? 100 : cur.cut)}%)` }} aria-hidden="true" />
        <span className="viz-scan" style={{ left: `${100 - (step < 0 ? 100 : cur.cut)}%`, opacity: step >= 0 && cur.cut > 0 ? 1 : 0 }} aria-hidden="true" />
      </div>
      <p className="viz-text" key={step}>{cur.text}</p>
      <ul className="viz-legend">
        <li><i className="lg-poor" />Poorly addressed</li>
        <li><i className="lg-part" />Partially addressed</li>
        <li><i className="lg-need" />Proposed / needed solution</li>
      </ul>
    </figure>
  );
}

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
      const L = b.ordered ? 'ol' : 'ul';
      return <L className={`cs-list ${b.ordered ? 'ordered' : ''}`}>{b.items.map((it) => <li key={it}>{it}</li>)}</L>;
    }
    case 'cards':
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
    case 'features': return <Features items={b.items} />;
    case 'subprojects': return <SubProjects items={b.project.subprojects} />;
    case 'themes': return <Themes items={b.items} />;
    case 'findingsviz': return <FindingsViz src={b.src} />;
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

/* The case-study bar: stays on screen, shows where you are, every chapter one click away. */
function CaseBar({ p, active }) {
  const [prog, setProg] = useState(0);
  const [menu, setMenu] = useState(null); // 'chapters' | 'work' | null
  const ids = p.sections.map((s) => s.id);
  const idx = Math.max(0, ids.indexOf(active));
  const atTop = active === 'top';
  const cur = p.sections[idx];
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setProg(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    const close = (e) => { if (!e.target.closest('.cbar')) setMenu(null); };
    document.addEventListener('click', close);
    return () => { window.removeEventListener('scroll', on); document.removeEventListener('click', close); };
  }, []);
  const jump = (id) => {
    setMenu(null);
    if (id === 'top') return window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <header className="cbar">
      <div className="cbar-in">
        <Link to="/#work" className="cbar-brand" aria-label="Back to all work">
          <span className="cbar-back" aria-hidden="true"><Arrow dir="left" size={15} /></span>
          <Logo size={34} />
        </Link>
        <div className="cbar-mid">
          <button className="cbar-now" onClick={() => setMenu(menu === 'chapters' ? null : 'chapters')} aria-expanded={menu === 'chapters'}>
            <span className="cbar-count">{atTop ? 'Intro' : `${String(idx + 1).padStart(2, '0')} / ${String(ids.length).padStart(2, '0')}`}</span>
            <span className="cbar-title" key={active}>{atTop ? p.caseTitle || p.title : cur.title}</span>
            <span className="cbar-caret" aria-hidden="true">▾</span>
          </button>
          <ol className="cbar-segs" aria-label="Chapters">
            {p.sections.map((s, k) => (
              <li key={s.id}>
                <button className={`${k < idx || (!atTop && k === idx) ? 'past' : ''} ${!atTop && k === idx ? 'on' : ''}`} onClick={() => jump(s.id)} aria-label={s.title}>
                  <span className="seg-tip">{String(k + 1).padStart(2, '0')} · {s.title}</span>
                </button>
              </li>
            ))}
          </ol>
          {menu === 'chapters' && (
            <ol className="cbar-menu chapters">
              <li><button className={atTop ? 'on' : ''} onClick={() => jump('top')}><i>00</i>Introduction</button></li>
              {p.sections.map((s, k) => (
                <li key={s.id}><button className={!atTop && k === idx ? 'on' : ''} onClick={() => jump(s.id)}><i>{String(k + 1).padStart(2, '0')}</i>{s.title}</button></li>
              ))}
            </ol>
          )}
        </div>
        <div className="cbar-more">
          <button className="cbar-cta" onClick={() => setMenu(menu === 'work' ? null : 'work')} aria-expanded={menu === 'work'}>
            <span className="hide-sm">More </span>work <span aria-hidden="true">▾</span>
          </button>
          {menu === 'work' && (
            <ul className="cbar-menu work">
              {projects.filter((x) => x.id !== p.id).map((x) => (
                <li key={x.id}>
                  <ProjectLink p={x} onClick={() => setMenu(null)}>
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
  const ids = project?.sections ? ['top', ...project.sections.map((sec) => sec.id)] : [];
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
          {(p.tags || [p.type]).map((t, k) => <span key={t} className={`pill ${k === 0 ? 'tone' : 'ghost'}`}>{t}</span>)}
          {p.comingSoon && <span className="pill ghost">Write-up in progress</span>}
        </Reveal>
        <Reveal as="h1" className="cs-title" delay={60}>{p.caseTitle || p.title}</Reveal>
        <Reveal as="p" className="cs-hook" delay={120}>{p.subtitle || p.hook}</Reveal>
        {!p.subtitle && <Reveal as="p" className="cs-sum" delay={170}>{p.summary}</Reveal>}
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
        {p.glance && <Reveal className="glance">
          <span className="eyebrow light">At a glance</span>
          <div className="glance-grid">
            {Object.entries(p.glance).map(([k, v]) => (
              <div key={k}><h3>{k}</h3><p>{v}</p></div>
            ))}
          </div>
        </Reveal>}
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
