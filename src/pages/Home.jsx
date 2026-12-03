import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects, filters } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import RecordPlayer from '../components/RecordPlayer';
import { Arrow, Reveal } from '../components/ui';

export default function Home() {
  const [filter, setFilter] = useState('all');
  const list = useMemo(
    () => projects.filter((p) => filter === 'all' || p.categories.includes(filter)),
    [filter]
  );

  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-text">
          <Reveal className="status">
            <span className="status-dot" aria-hidden="true" /> {profile.availability}
          </Reveal>
          <h1 id="hero-title" className="hero-title">
            <Reveal as="span" className="hello" delay={60}>Hi, I’m Tushita.</Reveal>
            <Reveal as="span" delay={140}>
              I design AI products people can <em>actually trust.</em>
            </Reveal>
          </h1>
          <Reveal className="hero-creds" delay={240}>
            <p>Experience Designer, MGXD at <strong>NC State University</strong>.</p>
            <p>Previously wrote code as a Software Engineer at <strong>Tech Mahindra</strong>.</p>
          </Reveal>
          <Reveal className="hero-ctas" delay={320}>
            <Link to="/about" className="btn btn-dark">More about me <Arrow dir="right" /></Link>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Resume <Arrow />
            </a>
          </Reveal>
        </div>
        <Reveal className="hero-art" delay={200}>
          <RecordPlayer />
        </Reveal>
      </section>

      <section id="work" className="work container" aria-label="Selected work">
        <Reveal className="work-head">
          <div className="filters" role="tablist" aria-label="Filter projects">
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
          </div>
        </Reveal>

        <div className="grid" key={filter}>
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 120} className={`grid-item tone-${projects.indexOf(p) % 4}`}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
