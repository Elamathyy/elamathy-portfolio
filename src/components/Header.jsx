import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import Magnetic from './Magnetic';

const NAV_ITEMS = [
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const isDarkHero = pathname === '/contact';
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingBtn(window.scrollY > 140);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const textToneClass = isDarkHero ? 'header-light' : 'header-dark';

  return (
    <>
      <header className={`site-header ${textToneClass}`}>
        <Magnetic strength={0.18}>
          <Link to="/" className="brand-link" aria-label="Elamathy E Home">
            <span className="brand-copy">©</span>
            <span className="brand-text">
              <span className="brand-main">Code by {PROFILE.shortBrand}</span>
              <span className="brand-alt">{PROFILE.name}</span>
            </span>
          </Link>
        </Magnetic>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.path;
            return (
              <Magnetic key={item.path} strength={0.22}>
                <Link
                  to={item.path}
                  className={`nav-link ${active ? 'is-active' : ''}`}
                >
                  <span>{item.label}</span>
                  <span className="nav-dot" />
                </Link>
              </Magnetic>
            );
          })}
          <a className="nav-resume" href="https://github.com/Elamathyy" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="nav-resume" href={PROFILE.resumeUrl} download>Résumé ↗</a>
        </nav>

        <button
          type="button"
          className={`mobile-menu-trigger ${isDarkHero ? 'light' : 'dark'}`}
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="burger-lines" />
          <span className="mobile-trigger-label">Menu</span>
        </button>
      </header>

      <AnimatePresence>
        {showFloatingBtn && !menuOpen && (
          <motion.div
            className="floating-burger-wrap"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Magnetic strength={0.3}>
              <button
                type="button"
                className="floating-burger"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
              >
                <span className="burger-lines" />
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.aside
              className="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              aria-label="Slide-out navigation"
            >
              <div className="drawer-curve" />

              <button
                type="button"
                className="drawer-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={24} strokeWidth={1.75} />
              </button>

              <div className="drawer-inner">
                <div className="drawer-section">
                  <p className="drawer-eyebrow">Navigation</p>
                  <div className="drawer-divider" />
                  <nav className="drawer-links">
                    {[{ label: 'Home', path: '/' }, ...NAV_ITEMS].map((item, idx) => {
                      const active = pathname === item.path;
                      return (
                        <motion.div
                          key={item.path}
                          initial={{ x: 40, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{
                            delay: 0.08 + idx * 0.05,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            to={item.path}
                            className={`drawer-link ${active ? 'is-active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                          >
                            {active && <span className="drawer-active-dot" />}
                            <span>{item.label}</span>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                <div className="drawer-footer">
                  <p className="drawer-eyebrow">Socials</p>
                  <div className="drawer-socials">
                    {PROFILE.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {s.label}
                      </a>
                    ))}
                    <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
                      Resume
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
