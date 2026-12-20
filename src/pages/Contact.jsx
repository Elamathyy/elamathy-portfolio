import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownLeft, Check } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from '../components/Magnetic';
import Footer from '../components/Footer';

const INITIAL_FORM = {
  name: '',
  email: '',
  organization: '',
  services: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name}${form.organization ? ` (${form.organization})` : ''}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.organization ? `Organization: ${form.organization}` : null,
        form.services ? `Role / Services: ${form.services}` : null,
        '',
        form.message,
      ]
        .filter(Boolean)
        .join('\n')
    );

    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page-contact">
      <section className="contact-hero container">
        <div className="contact-grid">
          <div className="contact-main">
            <motion.div
              className="contact-heading-wrap"
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1>
                <span className="contact-title-row">
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="contact-avatar"
                  />
                  <span>Let&apos;s start a</span>
                </span>
                <span>project together</span>
              </h1>
            </motion.div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <span className="form-index">01</span>
                <div className="form-input-col">
                  <label htmlFor="name">What&apos;s your name?</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Priya Sharma *"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <span className="form-index">02</span>
                <div className="form-input-col">
                  <label htmlFor="email">What&apos;s your email?</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="priya@company.com *"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <span className="form-index">03</span>
                <div className="form-input-col">
                  <label htmlFor="organization">
                    What&apos;s the name of your organization?
                  </label>
                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    placeholder="Company or Team Name"
                    value={form.organization}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <span className="form-index">04</span>
                <div className="form-input-col">
                  <label htmlFor="services">
                    What role or services are you looking for?
                  </label>
                  <input
                    id="services"
                    name="services"
                    type="text"
                    placeholder="AI/ML Engineer, Data Science, Analytics Dashboard ..."
                    value={form.services}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <span className="form-index">05</span>
                <div className="form-input-col">
                  <label htmlFor="message">Your message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Hello Elamathy, I'd love to discuss ..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-submit-row">
                <div className="form-submit-line" />
                <div className="form-submit-orb">
                  <Magnetic strength={0.3}>
                    <button
                      type="submit"
                      className="circle-cta circle-cta--blue circle-cta--submit"
                    >
                      <span>{submitted ? <Check size={28} /> : 'Send it!'}</span>
                    </button>
                  </Magnetic>
                </div>
              </div>

              {submitted && (
                <p className="form-success-note">
                  Opening your email client with your message pre-filled to{' '}
                  <strong>{PROFILE.email}</strong>.
                </p>
              )}
            </form>
          </div>

          <aside className="contact-sidebar">
            <div className="contact-arrow-wrap">
              <ArrowDownLeft size={24} strokeWidth={1.6} />
            </div>

            <div className="sidebar-block">
              <span className="sidebar-label">Contact Details</span>
              <a href={`mailto:${PROFILE.email}`} className="sidebar-link">
                {PROFILE.email}
              </a>
              <a href={`tel:${PROFILE.phoneRaw}`} className="sidebar-link">
                {PROFILE.phone}
              </a>
            </div>

            <div className="sidebar-block">
              <span className="sidebar-label">Details</span>
              <p className="sidebar-text">{PROFILE.name}</p>
              <p className="sidebar-text">{PROFILE.locationFull}</p>
              <p className="sidebar-text sidebar-muted">{PROFILE.availability}</p>
            </div>

            <div className="sidebar-block">
              <span className="sidebar-label">Socials</span>
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="sidebar-link"
                >
                  {s.label}
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="sidebar-link"
              >
                Resume (PDF)
              </a>
            </div>
          </aside>
        </div>
      </section>

      <Footer compact />
    </div>
  );
}
