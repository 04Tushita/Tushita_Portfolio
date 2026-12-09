import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, partners } from '../data/profile';
import { projects } from '../data/projects';
import { openQuickView } from '../components/Layout';
import { Arrow, Reveal } from '../components/ui';
import { asset } from '../lib/asset';

/* The hero can be read as a designer would see it, or as the engineer I used to be. */
function HeroCopy({ mode }) {
  if (mode === 'code') {
    return (
      <pre className="code" aria-label="The same introduction, written as code">
        <code>
          <span className="c-cm">{'// what this page looked like in my old job'}</span>{'\n'}
          <span className="c-tag">{'<Designer'}</span>{'\n'}
          {'  '}<span className="c-at">name</span>=<span className="c-str">"Tushita Kaul"</span>{'\n'}
          {'  '}<span className="c-at">now</span>=<span className="c-str">"MGXD @ NC State"</span>{'\n'}
          {'  '}<span className="c-at">before</span>=<span className="c-str">"Software Engineer @ Tech Mahindra"</span>{'\n'}
          {'  '}<span className="c-at">designsFor</span>=<span className="c-brace">{'{'}</span>[<span className="c-str">"AI"</span>, <span className="c-str">"trust"</span>, <span className="c-str">"humans"</span>]<span className="c-brace">{'}'}</span>{'\n'}
          <span className="c-tag">{'>'}</span>{'\n'}
          {'  '}I design AI tools that <span className="c-tag">{'<Highlight>'}</span>show their work.<span className="c-tag">{'</Highlight>'}</span>{'\n'}
          <span className="c-tag">{'</Designer>'}</span><span className="caret" aria-hidden="true" />
        </code>
      </pre>
    );
  }
  return (
    <div className="hero-copy">
      <h1 className="hero-title">
        I design AI tools that <span className="hl">show their work.</span>
      </h1>
      <p className="hero-lede">
        Hi, I’m Tushita. My first job was writing code. Now I research how people really work with AI,
        and design the tools that earn their trust instead of asking for it.
      </p>
    </div>
  );
}

function Hero() {
  const [mode, setMode] = useState('design');
  return (
    <section className="hero wrap" aria-label="Introduction">
      <div className="hero-main">
        <Reveal className="hero-meta">
          <span className="pill"><i className="dot" /> {profile.availability}</span>
          <span className="meta-line">Product designer · MGXD at NC State · Raleigh, NC</span>
        </Reveal>

        <Reveal delay={80} className="hero-swap" key={mode}>
          <HeroCopy mode={mode} />
        </Reveal>

        <Reveal delay={160} className="hero-controls">
          <div className="toggle" role="radiogroup" aria-label="View this introduction as">
            <span className="toggle-thumb" style={{ transform: mode === 'code' ? 'translateX(100%)' : 'none' }} />
            <button role="radio" aria-checked={mode === 'design'} className={mode === 'design' ? 'on' : ''} onClick={() => setMode('design')}>Design</button>
            <button role="radio" aria-checked={mode === 'code'} className={mode === 'code' ? 'on' : ''} onClick={() => setMode('code')}>Code</button>
          </div>
          <span className="scribble" aria-hidden="true">
            <svg width="44" height="22" viewBox="0 0 44 22" fill="none"><path d="M42 16C30 18 14 14 5 6m0 0l1 8m-1-8l8 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            psst, I speak both
          </span>
        </Reveal>

        <Reveal delay={240} className="hero-ctas">
          <a href="#work" className="btn btn-dark">See my work <Arrow dir="down" /></a>
          <button className="btn btn-ghost" onClick={openQuickView}>Skimming? Start here</button>
        </Reveal>
      </div>

      <Reveal delay={200} className="hero-fan">
        {projects.map((p, i) => (
          <a key={p.id} href={`#p-${p.id}`} className={`fan-card fan-${i}`} aria-label={`Jump to ${p.title}`}>
            <img src={asset(p.thumb)} alt="" />
            <span>{p.title}</span>
          </a>
        ))}
        <span className="fan-note scribble" aria-hidden="true">hover me</span>
      </Reveal>
    </section>
  );
}

function Partners() {
  return (
    <Reveal className="wrap partners">
      <span className="partners-label">I’ve designed with and for</span>
      <ul>
        {partners.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </Reveal>
  );
}

function ProjectRow({ p, i }) {
  return (
    <article id={`p-${p.id}`} className={`row tone-${p.color} ${i % 2 ? 'flip' : ''}`}>
      <Reveal className="row-media">
        <Link to={`/work/${p.id}`} className="row-frame" aria-label={`Read the ${p.title} case study`}>
          <img src={asset(p.thumb)} alt={`${p.title} preview`} loading="lazy" />
          <span className="row-open">Open case study <Arrow /></span>
        </Link>
      </Reveal>
      <Reveal className="row-text" delay={100}>
        <div className="row-top">
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <span>{p.type}</span>
          <span className="dim">{p.year}</span>
        </div>
        <h3 className="row-title">{p.title}</h3>
        <p className="row-hook">{p.hook}</p>
        <p className="row-sum">{p.summary}</p>
        <dl className="row-glance">
          <div><dt>Role</dt><dd>{p.meta.Role}</dd></div>
          <div><dt>{p.meta.Team ? 'Team' : 'Course'}</dt><dd>{p.meta.Team || p.meta.Course}</dd></div>
          <div><dt>When</dt><dd>{p.meta.Timeline}</dd></div>
        </dl>
        <div className="row-ctas">
          <Link to={`/work/${p.id}`} className="btn btn-dark">Read the case study <Arrow /></Link>
          {p.links && (
            <a href={p.links[1].href} target="_blank" rel="noreferrer" className="btn btn-ghost">Try the prototype <Arrow dir="up-right" /></a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

function AboutTeaser() {
  return (
    <section className="wrap teaser">
      <Reveal className="teaser-card">
        <div className="teaser-notes" aria-hidden="true">
          <span className="sticky butter">engineer</span>
          <span className="sticky rose">designer</span>
          <span className="sticky lilac">researcher</span>
          <span className="sticky sage">singer</span>
        </div>
        <div className="teaser-text">
          <span className="eyebrow">Beyond the case studies</span>
          <h2 className="h2">There’s a person behind all those sticky notes.</h2>
          <p className="lede">I teach, I sing, I moved across the world for design school, and I care a little too much about spacing.</p>
          <Link to="/about" className="btn btn-dark">Meet me properly <Arrow /></Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <section id="work" className="wrap work" aria-labelledby="work-title">
        <Reveal className="sec-head">
          <span className="eyebrow">Selected work</span>
          <h2 id="work-title" className="h2">Four projects. Four very different groups of people.</h2>
        </Reveal>
        {projects.map((p, i) => <ProjectRow key={p.id} p={p} i={i} />)}
      </section>
      <AboutTeaser />
    </>
  );
}
