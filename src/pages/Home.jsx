import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from '../components/Magnetic';
import ProjectArtwork from '../components/ProjectArtwork';
import ProjectModal from '../components/ProjectModal';
import Footer from '../components/Footer';

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState(null);

  const handleListMouseMove = (e) => {
    setCursor({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="page-home">
      {/* Hero Section */}
      <section className="hero-editorial">
        <div className="hero-editorial-copy">
          <p className="hero-editorial-eyebrow"><span aria-hidden="true" /> Tamil Nadu, India</p>
          <h1>{PROFILE.name}</h1>
          <p className="hero-editorial-role">{PROFILE.heroRoles[0]} <span aria-hidden="true">/</span> {PROFILE.heroRoles[1]}</p>
          <p className="hero-editorial-description">Building practical projects in machine learning, analytics and software engineering.</p>
          <div className="hero-editorial-actions">
            <Link to="/work">View projects <ArrowUpRight size={17} /></Link>
            <a href="mailto:elamathy.el@gmail.com">Contact me <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="hero-editorial-portrait">
          <img src={PROFILE.portrait} alt={`Portrait of ${PROFILE.name}`} fetchPriority="high" />
        </div>
      </section>

      {/* About Intro Section */}
      <section className="intro-section container">
        <div className="intro-grid">
          <motion.h2
            className="intro-headline"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.headline}
          </motion.h2>

          <motion.div
            className="intro-side"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="intro-copy">{PROFILE.summary}</p>
            <div className="intro-cta-wrap">
              <Magnetic strength={0.3}>
                <Link to="/about" className="circle-cta circle-cta--dark">
                  <span>About me</span>
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Recent Work Interactive List */}
      <section
        className="recent-work-section container"
        onMouseMove={handleListMouseMove}
      >
        <p className="section-eyebrow">Recent work</p>

        <div className="work-list">
          {PROFILE.projects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="work-row"
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => setSelectedProject(project)}
            >
              <span className="work-row-title">{project.title}</span>
              <span className="work-row-role">{project.roleLabel}</span>
            </button>
          ))}
        </div>

        {/* Floating preview card on desktop hover */}
        {hoveredProject && (
          <motion.div
            className="work-hover-preview"
            style={{
              left: cursor.x,
              top: cursor.y,
            }}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="work-hover-inner">
              <ProjectArtwork project={hoveredProject} />
              <div className="work-hover-badge">View</div>
            </div>
          </motion.div>
        )}

        {/* Showcase Cards Grid */}
        <div className="showcase-grid">
          {PROFILE.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              className="showcase-card"
              initial={{ y: 36, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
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
                <span className="showcase-tech">{project.cardMeta}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="more-work-wrap">
          <Magnetic strength={0.22}>
            <Link to="/work" className="pill-btn pill-btn--light">
              <span>More work</span>
              <sup className="pill-count">{PROFILE.projects.length}</sup>
            </Link>
          </Magnetic>
        </div>
      </section>

      {/* Experience Snapshot */}
      <section className="snapshot-section container">
        <div className="snapshot-head">
          <p className="section-eyebrow">Experience &amp; Recognition</p>
          <Link to="/about" className="inline-arrow-link">
            <span>Full profile</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="snapshot-grid">
          {PROFILE.experience.map((exp) => (
            <div key={exp.role} className="snapshot-item">
              <span className="snapshot-period">{exp.period}</span>
              <h3>{exp.role}</h3>
              <p>{exp.company}</p>
            </div>
          ))}
        </div>

        <div className="snapshot-award-bar">
          <a
            href={PROFILE.achievements[0].href}
            target="_blank"
            rel="noreferrer"
            className="award-chip award-chip--link"
          >
            <span className="award-dot" />
            <strong>{PROFILE.achievements[0].title}</strong>
            <span>{PROFILE.achievements[0].detail}</span>
            <ArrowUpRight size={14} className="award-chip-icon" />
          </a>
          <a
            href={PROFILE.achievements[1].href}
            target="_blank"
            rel="noreferrer"
            className="award-chip award-chip--link"
          >
            <span className="award-dot award-dot--muted" />
            <strong>{PROFILE.achievements[1].title}</strong>
            <span>{PROFILE.achievements[1].detail}</span>
            <ArrowUpRight size={14} className="award-chip-icon" />
          </a>
          <div className="award-chip">
            <span className="award-dot award-dot--muted" />
            <strong>{PROFILE.education[0].degree}</strong>
            <span>SRM Madurai · {PROFILE.education[0].period}</span>
          </div>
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
