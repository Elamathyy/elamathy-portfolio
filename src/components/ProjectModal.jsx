import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <div className="modal-artwork">
              <ProjectArtwork project={project} />
            </div>

            <div className="modal-body">
              <div className="modal-header-meta">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <h3 id="project-modal-title" className="modal-title">
                {project.title}
              </h3>
              <p className="modal-subtitle">{project.subtitle}</p>

              <div className="modal-metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="modal-metric">
                    <span className="modal-metric-value">{m.value}</span>
                    <span className="modal-metric-label">{m.label}</span>
                  </div>
                ))}
              </div>

              <ul className="modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="modal-tech-list">
                {project.tech.map((t) => (
                  <span key={t} className="skill-pill skill-pill--small">
                    {t}
                  </span>
                ))}
              </div>

              <div className="modal-links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`modal-link-btn ${link.primary ? 'is-primary' : ''}`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
