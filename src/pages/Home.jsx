import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Globe } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from '../components/Magnetic';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Footer from '../components/Footer';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="page-home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-portrait-stage">
          <img
            src="/assets/elamathy-hero.webp"
            alt={PROFILE.name}
            className="hero-portrait"
          />
          <div className="hero-portrait-vignette" aria-hidden="true" />
        </div>

        <motion.div
          className="hero-location-pill"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-location-text">
            <span>Located in</span>
            <strong>Tamil Nadu, India</strong>
          </div>
          <div className="hero-globe-circle">
            <Globe className="hero-globe-icon" size={28} strokeWidth={1.35} />
          </div>
        </motion.div>

        <motion.div
          className="hero-role-block"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <ArrowDownRight className="hero-role-arrow" size={26} strokeWidth={1.7} />
          <p className="hero-role-lines">
            <span>{PROFILE.heroRoles[0]}</span>
            <span>{PROFILE.heroRoles[1]}</span>
          </p>
        </motion.div>

        <div className="hero-name-wrap">
          <p className="hero-study-label">B.Tech · Artificial Intelligence &amp; Data Science</p>
          <h1 className="hero-name">{PROFILE.name}</h1>
          <div className="hero-actions">
            <Link to="/work" className="hero-action-primary">View projects <ArrowUpRight size={16} /></Link>
            <a className="hero-action-secondary" href={PROFILE.resumeUrl} download>Download résumé <ArrowUpRight size={16} /></a>
            <a className="hero-action-secondary" href="mailto:elamathy.el@gmail.com">Contact me <ArrowUpRight size={16} /></a>
          </div>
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
                <Link to="/about" className="circle-cta circle-cta--dark cta-pill">
                  <span>About me</span>
                  <span className="cta-pill-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={1.8} />
                  </span>
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="skills-strip container" aria-labelledby="skills-title">
        <p className="section-eyebrow">Core toolkit</p>
        <h2 id="skills-title">Skills at a glance</h2>
        <div className="skills-strip-list">
          {['Python', 'SQL', 'Machine Learning', 'RAG & NLP', 'FastAPI', 'Power BI', 'React'].map(skill => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="featured-projects container" aria-labelledby="featured-title">
        <div className="featured-heading">
          <div><p className="section-eyebrow">Selected work</p><h2 id="featured-title">Projects in practice</h2></div>
          <Link to="/work" className="inline-arrow-link">All projects <ArrowUpRight size={16} /></Link>
        </div>
        <div className="project-card-grid">
          {PROFILE.projects.map(project => <ProjectCard key={project.id} project={project} onDetails={() => setSelectedProject(project)} />)}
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
