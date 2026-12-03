import React from 'react';
import { Link } from 'react-router-dom';
import { Arrow, Placeholder } from './ui';

export default function ProjectCard({ project, index }) {
  const kind = { ai: 'AI & Product', research: 'Research', immersive: 'Immersive' }[project.categories[0]];
  return (
    <Link to={`/work/${project.id}`} className={`card ${project.comingSoon ? 'card-soon' : ''}`}>
      <div className="card-media">
        <Placeholder
          label={project.comingSoon ? 'Case study in progress' : `Thumbnail: ${project.thumbLabel}`}
          src={project.thumb}
          ratio="4/3"
          variant="thumb"
        />
        <span className="card-pill">{project.comingSoon ? 'Coming soon' : 'Read case study'} <Arrow /></span>
      </div>
      <div className="card-body">
        <div className="card-top">
          <span>{kind}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-tagline">{project.tagline}</p>
        <p className="card-summary">{project.summary}</p>
        <ul className="tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
