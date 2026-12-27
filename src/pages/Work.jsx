import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Footer from '../components/Footer';

const FILTERS = ['All', 'AI & NLP', 'Forecasting', 'Analytics', 'Computer Vision'];

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const projects = filter === 'All' ? PROFILE.projects : PROFILE.projects.filter(p => p.filterTag === filter);
  return (
    <div className="page-subpage">
      <section className="work-heading container">
        <p className="section-eyebrow">Portfolio / Projects</p>
        <h1>Selected work</h1>
        <p>Explore the problem, approach and results behind each project. Open a live demo or view the details.</p>
        <div className="project-filters" aria-label="Filter projects">
          {FILTERS.map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
      </section>
      <section className="container work-card-section" aria-label="Projects">
        <div className="project-card-grid">{projects.map(p => <ProjectCard key={p.id} project={p} onDetails={() => setSelected(p)} />)}</div>
      </section>
      <Footer />
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
