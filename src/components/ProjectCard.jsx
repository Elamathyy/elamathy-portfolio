import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

export default function ProjectCard({ project, onDetails }) {
  return (
    <article className="project-card">
      <button type="button" className="project-card-preview" onClick={onDetails} aria-label={`View ${project.title} details`}>
        <ProjectArtwork project={project} />
      </button>
      <div className="project-card-body">
        <p className="project-card-category">{project.category}</p>
        <h3><button type="button" onClick={onDetails}>{project.title}</button></h3>
        <p className="project-card-summary">{project.summary}</p>
        <div className="project-card-tags">{project.tech.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
        <div className="project-card-links">
          {project.links.map(link => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={link.primary ? 'primary' : ''}>{link.label} <ArrowUpRight size={15} /></a>)}
          <button type="button" onClick={onDetails}>Details <ArrowUpRight size={15} /></button>
        </div>
      </div>
    </article>
  );
}
