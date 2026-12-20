import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Globe } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from '../components/Magnetic';
import Footer from '../components/Footer';

export default function About() {
  return (
    <div className="page-subpage">
      <section className="subpage-hero container">
        <motion.h1
          className="subpage-title"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {PROFILE.aboutHeroHeadline}
        </motion.h1>

        <div className="about-divider-row">
          <div className="about-divider-line" />
          <div className="about-globe-badge" aria-hidden="true">
            <Globe size={38} strokeWidth={1.3} className="hero-globe-icon" />
          </div>
        </div>

        <div className="about-bio-grid">
          <div className="about-bio-copy">
            <p className="about-lead">{PROFILE.aboutSubtext}</p>
            <p className="about-location-note">
              {PROFILE.locationFull} · <span>{PROFILE.availability}</span>
            </p>
            <div className="about-actions">
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-btn--light"
                >
                  <span>View Resume PDF</span>
                  <ArrowUpRight size={16} />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="about-portrait-card">
            <img src={PROFILE.portrait} alt={PROFILE.name} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="about-section container">
        <h2 className="about-section-heading">I can help you with ...</h2>
        <div className="services-grid">
          {PROFILE.services.map((service) => (
            <div key={service.number} className="service-card">
              <span className="service-number">{service.number}</span>
              <div className="service-line" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Internship Experience */}
      <section className="about-section container">
        <p className="section-eyebrow">Internship Experience</p>
        <div className="timeline-list">
          {PROFILE.experience.map((exp) => (
            <div key={exp.role} className="timeline-row">
              <div className="timeline-period">{exp.period}</div>
              <div className="timeline-main">
                <h3>{exp.role}</h3>
                <p className="timeline-company">{exp.company}</p>
                <ul className="timeline-points">
                  {exp.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education, Certifications & Achievements */}
      <section className="about-section container">
        <div className="credentials-grid">
          <div>
            <p className="section-eyebrow">Education</p>
            {PROFILE.education.map((edu) => (
              <div key={edu.degree} className="credential-card">
                <span className="credential-period">{edu.period}</span>
                <h3>{edu.degree}</h3>
                <p>{edu.institution}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="section-eyebrow">Certifications</p>
            <div className="credential-stack">
              {PROFILE.certifications.map((cert) => (
                <div key={cert.title} className="credential-card">
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-eyebrow">Achievements</p>
            <div className="credential-stack">
              {PROFILE.achievements.map((ach) => (
                <div key={ach.title} className="credential-card credential-card--award">
                  <div className="credential-award-title">
                    <Award size={18} />
                    <h3>{ach.title}</h3>
                  </div>
                  <p>{ach.detail}</p>
                  {ach.href && (
                    <a
                      href={ach.href}
                      target="_blank"
                      rel="noreferrer"
                      className="credential-post-link"
                    >
                      <span>View LinkedIn Post</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="about-section container about-skills-section">
        <p className="section-eyebrow">Technical Skills</p>
        <div className="skill-groups-grid">
          {PROFILE.skillGroups.map((group) => (
            <div key={group.category} className="skill-group">
              <h3>{group.category}</h3>
              <div className="skill-pills-wrap">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
