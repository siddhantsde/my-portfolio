import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';
import { soundEngine } from '../../utils/sound';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({ soundEnabled, onToggleSound }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('spawn');

  const navLinks = [
    { id: 'projects', label: 'work' },
    { id: 'profile', label: 'about' },
    { id: 'experience', label: 'experience' },
    { id: 'inventory', label: 'inventory' },
    { id: 'favorites', label: 'vault' },
    { id: 'contact', label: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['spawn', 'profile', 'projects', 'experience', 'inventory', 'favorites', 'education', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    setMobileMenuOpen(false);

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    onToggleSound();
  };

  return (
    <header className={styles.headerWrapper}>
      <div className={`page-container ${styles.inner}`}>
        {/* Brand */}
        <a href="#spawn" onClick={handleBrandClick} className={styles.brand} aria-label="Siddhant Khandelwal Home">
          <span className={styles.brandDot} />
          <span className={styles.brandName}>siddhant.k</span>
        </a>

        {/* Right Nav */}
        <div className={styles.rightGroup}>
          <nav className={styles.desktopNav} aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(link.id, e)}
                className={`${styles.navLink} ${activeSection === link.id ? styles.active : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            className={`${styles.soundToggle} ${soundEnabled ? styles.active : ''}`}
            title={soundEnabled ? 'Disable Synthesized Audio' : 'Enable Synthesized Audio'}
            aria-label="Sound Toggle"
          >
            <span className={styles.soundIndicator} />
            <span>{soundEnabled ? 'SFX: ON' : 'SFX: OFF'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className={styles.mobileMenuBtn}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? 'CLOSE ✕' : 'MENU ☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className={styles.mobileDrawer}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(link.id, e)}
              className={styles.mobileNavLink}
            >
              <span>{link.label}</span>
              <span style={{ color: 'var(--color-grass)', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>↗</span>
            </a>
          ))}
          <div className={styles.mobileDrawerFooter}>
            <span style={{ fontSize: '11px', color: 'var(--color-quartz-muted)', fontFamily: 'var(--font-heading)' }}>
              siddhant khandelwal
            </span>
          </div>
        </div>
      )}
    </header>
  );
};
