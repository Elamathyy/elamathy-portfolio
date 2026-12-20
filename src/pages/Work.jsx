import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from '../components/Magnetic';
import ProjectArtwork from '../components/ProjectArtwork';
import ProjectModal from '../components/ProjectModal';
import Footer from '../components/Footer';

const FILTERS = ['All', 'AI & NLP', 'Forecasting', 'Computer Vision'];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('list');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return PROFILE.projects;
    return PROFILE.projects.filter((p) => p.filterTag === activeFilter);
  }, [activeFilter]);

  const countFor = (filter) =>
    filter === 'All'
      ? PROFILE.projects.length
      : PROFILE.projects.filter((p) => p.filterTag === filter).length;

  return (
    <div className="page-subpage">
      <section className="subpage-hero container">
        <motion.h1
          className="subpage-title"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          Building intelligent products
          <br />
          with real-world impact
        </motion.h1>

        <div className="work-controls">
          <div className="filter-group" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  <span>{filter}</span>
                  <sup className="pill-count">{countFor(filter)}</sup>
                </button>
              );
            })}
          </div>

          <div className="view-toggle" aria-label="Switch layout">
            <button
              type="button"
              className={`view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
              onClick={() => setViewMode('list')}
              aria-label="List view"
            >
              <List size={18} />
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
            >
              <LayoutGrid size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="work-content container">
        {viewMode === 'list' ? (
          <div className="work-table">
            <div className="work-table-head">
              <span>Project</span>
              <span>Focus</span>
              <span>Tech Stack</span>
              <span>Year</span>
            </div>

            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                className="work-table-row"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="work-table-title">
                  <h3>{project.title}</h3>
                  <p>{project.subtitle}</p>
                </div>
                <span className="work-table-cell">{project.roleLabel}</span>
                <span className="work-table-cell">{project.cardMeta}</span>
                <span className="work-table-cell work-table-year">
                  {project.year}
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="showcase-grid showcase-grid--work">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                className="showcase-card"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.03, duration: 0.25 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="showcase-art-wrap">
                  <ProjectArtwork project={project} />
                </div>
                <div className="showcase-meta">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.subtitle}</p>
                  </div>
                  <span className="showcase-tech">{project.year}</span>
                </div>
                <p className="showcase-summary">{project.summary}</p>
                <div
                  className="showcase-direct-links"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <div className="more-work-wrap">
          <Magnetic strength={0.22}>
            <a
              href="https://github.com/Elamathyy?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--light"
            >
              <span>GitHub Archive</span>
              <ArrowUpRight size={16} />
            </a>
          </Magnetic>
        </div>
      </section>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
