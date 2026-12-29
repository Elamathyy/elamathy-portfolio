import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from './Magnetic';

function formatLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '10:00 AM';
  }
}

export default function Footer({ compact = false }) {
  const [time, setTime] = useState(formatLocalTime);

  useEffect(() => {
    const id = setInterval(() => setTime(formatLocalTime()), 30000);
    return () => clearInterval(id);
  }, []);

  if (compact) {
    return (
      <footer className="site-footer site-footer--compact">
        <div className="footer-bottom">
          <div className="footer-meta-group">
            <div className="footer-meta-block">
              <span className="footer-label">Version</span>
              <span className="footer-value">{PROFILE.edition}</span>
            </div>
            <div className="footer-meta-block">
              <span className="footer-label">Local time</span>
              <span className="footer-value">
                {time} {PROFILE.timezoneLabel}
              </span>
            </div>
          </div>

          <div className="footer-meta-block">
            <span className="footer-label">Socials</span>
            <div className="footer-socials">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="footer-social-link"
                >
                  {s.label}
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <div className="footer-wrapper">
      <div className="footer-curve-wrap" aria-hidden="true">
        <div className="footer-curve-shape" />
      </div>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-cta-head">
            <div className="footer-heading-row">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="footer-avatar"
              />
              <h2>Let&apos;s work</h2>
            </div>
            <div className="footer-heading-row second">
              <h2>together</h2>
              <ArrowDownLeft className="footer-arrow" size={26} strokeWidth={1.6} />
            </div>
          </div>

          <div className="footer-divider-row">
            <div className="footer-divider-line" />
            <div className="footer-orb-position">
              <Magnetic strength={0.32}>
                <Link to="/contact" className="circle-cta circle-cta--blue cta-pill">
                  <span>Get in touch</span>
                  <span className="cta-pill-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={1.8} />
                  </span>
                </Link>
              </Magnetic>
            </div>
          </div>

          <div className="footer-contact-pills">
            <Magnetic strength={0.18}>
              <a href={`mailto:${PROFILE.email}`} className="pill-btn pill-btn--dark">
                <span>{PROFILE.email}</span>
              </a>
            </Magnetic>
            {PROFILE.phoneRaw && <Magnetic strength={0.18}>
              <a href={`tel:${PROFILE.phoneRaw}`} className="pill-btn pill-btn--dark">
                <span>{PROFILE.phone}</span>
              </a>
            </Magnetic>}
            {PROFILE.socials
              .filter((social) => social.label === 'LinkedIn' || social.label === 'GitHub')
              .map((social) => (
                <Magnetic key={social.label} strength={0.18}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn pill-btn--dark footer-social-cta"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </Magnetic>
              ))}
            <Magnetic strength={0.18}>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-btn pill-btn--dark"
              >
                <span>Download Resume</span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-meta-group">
            <div className="footer-meta-block">
              <span className="footer-label">Version</span>
              <span className="footer-value">{PROFILE.edition}</span>
            </div>
            <div className="footer-meta-block">
              <span className="footer-label">Local time</span>
              <span className="footer-value">
                {time} {PROFILE.timezoneLabel}
              </span>
            </div>
          </div>

          <div className="footer-meta-block">
            <span className="footer-label">Socials</span>
            <div className="footer-socials">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="footer-social-link"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
