import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: 'Models', href: '#models' },
    { label: 'Engineering', href: '#engineering' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Fastlane', href: '#cta' }
  ];

  // Smooth scroll handler utilizing globally exposed Lenis instance
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const scrollToTarget = () => {
      if (window.lenis) {
        window.lenis.scrollTo(targetId, {
          duration: 1.8,
          offset: -80, // Accounts for sticky header height
          easing: (t) => 1 - Math.pow(1 - t, 4), // Smooth quartic ease-out
        });
      } else {
        const el = document.querySelector(targetId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    };

    // If the mobile menu is open, delay scroll until drawer animation completes
    if (isOpen) {
      setIsOpen(false);
      setTimeout(scrollToTarget, 450);
    } else {
      scrollToTarget();
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '64px',
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--colors-hairline)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 var(--spacing-lg)'
      }}>
        {/* Brand Logo */}
        <a 
          href="#" 
          onClick={handleLogoClick}
          style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', gap: '8px' }}
        >
          {/* SVG BMW Roundel + M Tricolor */}
          <svg width="45" height="32" viewBox="0 0 45 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* M stripes */}
            <rect x="0" y="8" width="4" height="16" fill="var(--colors-m-blue-light)" />
            <rect x="5" y="8" width="4" height="16" fill="var(--colors-m-blue-dark)" />
            <rect x="10" y="8" width="4" height="16" fill="var(--colors-m-red)" />
            {/* M letter */}
            <path d="M19 8H23.5L26 15.5L28.5 8H33V24H29.5V13L27 20.5H25L22.5 13V24H19V8Z" fill="#FFFFFF" />
          </svg>
          <span className="label-uppercase" style={{ color: 'var(--colors-on-dark)', fontSize: '15px' }}>
            Motorsport
          </span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '32px' }} className="desktop-only">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="label-uppercase"
              style={{
                color: 'var(--colors-body)',
                textDecoration: 'none',
                fontSize: '13px',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#ffffff'}
              onMouseLeave={(e) => e.target.style.color = 'var(--colors-body)'}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a 
            href="#models" 
            onClick={(e) => handleScrollTo(e, '#models')}
            className="btn-primary-outline configure-btn"
          >
            Configure
          </a>
          
          {/* Hamburger Menu Toggle — visibility controlled by .hamburger-btn CSS class */}
          <button 
            onClick={toggleMenu}
            aria-label="Toggle Menu"
            className="hamburger-btn"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '24px',
              height: '16px',
              padding: 0,
              zIndex: 1001
            }}
          >
            <span style={{
              width: '100%',
              height: '2px',
              backgroundColor: '#ffffff',
              transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
              transition: 'transform 0.3s'
            }} />
            <span style={{
              width: '100%',
              height: '2px',
              backgroundColor: '#ffffff',
              opacity: isOpen ? 0 : 1,
              transition: 'opacity 0.3s'
            }} />
            <span style={{
              width: '100%',
              height: '2px',
              backgroundColor: '#ffffff',
              transform: isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              transition: 'transform 0.3s'
            }} />
          </button>
        </div>
      </header>

      {/* CSS style overrides for responsive nav and configure button */}
      <style>{`
        .configure-btn {
          height: 36px;
          padding: 0 20px;
          font-size: 11px;
          display: none;
        }
        .hamburger-btn {
          display: flex !important;
        }
        @media (min-width: 768px) {
          .configure-btn {
            display: inline-flex !important;
          }
          .hamburger-btn {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-only {
            display: none !important;
          }
        }
      `}</style>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100vh',
              backgroundColor: 'var(--colors-canvas)',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '24px'
            }}
          >
            {/* Decorative tricolor top border for the drawer */}
            <div style={{
              position: 'absolute',
              top: '64px',
              left: 0,
              width: '100%',
              height: '4px',
              background: 'linear-gradient(to right, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)'
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', textAlign: 'center' }}>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  className="display-sm"
                  style={{
                    color: 'var(--colors-on-dark)',
                    textDecoration: 'none',
                    textTransform: 'uppercase'
                  }}
                >
                  {chapterTitleFix(link.label)}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{ marginTop: '24px' }}
              >
                <a 
                  href="#models" 
                  onClick={(e) => handleScrollTo(e, '#models')} 
                  className="btn-primary" 
                  style={{ width: '200px' }}
                >
                  Explore Models
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Helper to keep uppercase labels intact
function chapterTitleFix(label) {
  return label.toUpperCase();
}
