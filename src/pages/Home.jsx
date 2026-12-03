import React, { useMemo, useState } from 'react';
import { profile, strengths, experience, toolkit, facts } from '../data/profile';
import { projects, filters } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Waveform from '../components/Waveform';
import { Arrow, Placeholder, Reveal } from '../components/ui';

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <Reveal className="status">
        <span className="status-dot" aria-hidden="true" /> {profile.availability}
      </Reveal>

      <h1 id="hero-title" className="hero-title">
        <Reveal as="span" className="hero-line hello" delay={60}>Hi, I’m Tushita.</Reveal>
        <Reveal as="span" className="hero-line" delay={140}>I design AI products</Reveal>
        <Reveal as="span" className="hero-line" delay={220}>people can actually trust.</Reveal>
      </h1>

      <div className="hero-grid">
        <Reveal as="p" className="hero-intro" delay={320}>
          An engineer turned experience designer. I used to write the code; now I research, map and
          design the tools on the other side of it, so complex, high-stakes work feels clear to the
          humans doing it.
        </Reveal>
        <Reveal className="hero-side" delay={400}>
          <div className="hero-creds">
            <div>
              <span className="label">Currently</span>
              <p>Master’s in Graphic &amp; Experience Design at <strong>NC State</strong>, and a Teaching Assistant</p>
            </div>
            <div>
              <span className="label">Previously</span>
              <p>Associate Software Engineer at <strong>Tech Mahindra</strong></p>
            </div>
          </div>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-dark">See my work <Arrow dir="down" /></a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Resume <Arrow />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={560}>
        <Waveform />
      </Reveal>
    </section>
  );
}

const icon = (d) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const icons = [
  icon(<><path d="M8 7l-5 5 5 5" /><path d="M16 7l5 5-5 5" /><path d="M13.5 4l-3 16" /></>),
  icon(<><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>),
  icon(<><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z" /><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /></>),
];

function Strengths() {
  return (
    <section className="section container" aria-labelledby="how-title">
      <div className="section-head">
        <Reveal className="kicker">How I work</Reveal>
        <Reveal as="h2" id="how-title" className="h2" delay={80}>
          A designer who has been on the other side of the handoff.
        </Reveal>
      </div>
      <div className="strengths">
        {strengths.map((s, i) => (
          <Reveal key={s.label} className="strength" delay={i * 110}>
            <span className="strength-icon" aria-hidden="true">{icons[i]}</span>
            <h3>{s.label}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Work() {
  const [filter, setFilter] = useState('all');
  const list = useMemo(
    () => projects.filter((p) => filter === 'all' || p.categories.includes(filter)),
    [filter]
  );

  return (
    <section id="work" className="section container" aria-labelledby="work-title">
      <div className="section-head row">
        <div>
          <Reveal className="kicker">Side A</Reveal>
          <Reveal as="h2" id="work-title" className="h2" delay={80}>
            Selected work <sup className="count">({String(projects.length).padStart(2, '0')})</sup>
          </Reveal>
        </div>
        <Reveal className="filters" role="tablist" aria-label="Filter projects" delay={160}>
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`chip ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </Reveal>
      </div>

      <div className="grid" key={filter}>
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 120} className="grid-item">
            <ProjectCard project={p} index={projects.indexOf(p)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section container about" aria-labelledby="about-title">
      <div className="section-head">
        <Reveal className="kicker">Side B</Reveal>
        <Reveal as="h2" id="about-title" className="h2" delay={80}>
          The person behind the pixels.
        </Reveal>
      </div>

      <div className="about-grid">
        <Reveal className="about-aside">
          <Placeholder label="Portrait photo" ratio="4/5" variant="photo" />
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="about-main">
          <Reveal className="bio" delay={80}>
            <p className="bio-lead">
              I started out writing software, and I kept noticing how often the people using it got
              forgotten along the way.
            </p>
            <p>
              A B.Tech in Computer Science with a specialization in AI &amp; ML, then work as an
              Associate Software Engineer at Tech Mahindra, taught me how products actually get built.
              That is what pulled me toward design. Today I’m pursuing my Master’s in Graphic &amp;
              Experience Design at NC State, designing tools for complex, high-stakes work and asking
              how AI can support people’s judgement instead of replacing it.
            </p>
            <p>
              Outside the studio, music is my greatest inspiration. Singing taught me discipline,
              perseverance and how to really listen, and I bring all three into every critique and
              collaboration.
            </p>
          </Reveal>

          <Reveal className="block" delay={120}>
            <h3 className="block-title">Experience &amp; education</h3>
            <ul className="timeline">
              {experience.map((e) => (
                <li key={e.title}>
                  <span className="t-period">{e.period}</span>
                  <span className="t-title">{e.title}</span>
                  <span className="t-org">{e.org}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="block" delay={160}>
            <h3 className="block-title">Toolkit</h3>
            <div className="toolkit">
              {Object.entries(toolkit).map(([group, items]) => (
                <div key={group}>
                  <span className="tk-group">{group}</span>
                  <ul className="tags">
                    {items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Strengths />
      <Work />
      <About />
    </>
  );
}
