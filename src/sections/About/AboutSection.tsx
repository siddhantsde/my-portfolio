import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './AboutSection.module.css';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { soundEngine } from '../../utils/sound';
import {
  SiddhantAvatarSvg,
  InterestDataIcon,
  InterestSoftwareIcon,
  InterestGeographyIcon,
  InterestMapsIcon,
  InterestGeopoliticsIcon,
} from './aboutVisuals';

export const AboutSection: React.FC = () => {
  const { profile, educationMeta } = PORTFOLIO_DATA;
  const [avatarRevealed, setAvatarRevealed] = useState(false);

  const toggleAvatarDetail = () => {
    soundEngine.playClick();
    setAvatarRevealed((prev) => !prev);
  };

  const handleExploreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    soundEngine.playBlockPlace();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGithubClick = () => {
    soundEngine.playBlockPlace();
  };

  // 5 Verified Interests with bespoke miniature pixel-art voxel scenes
  const interests = [
    {
      id: 'interest-data',
      name: 'Data',
      domain: 'Systems & Pipelines',
      desc: 'Analytical engines, querying, modeling, and distributed stores.',
      icon: <InterestDataIcon size={34} />,
    },
    {
      id: 'interest-software',
      name: 'Software',
      domain: 'Engineering & Logic',
      desc: 'Clean problem solving, foundational systems, and reliable code.',
      icon: <InterestSoftwareIcon size={34} />,
    },
    {
      id: 'interest-geography',
      name: 'Geography',
      domain: 'Physical & Regional',
      desc: 'Global physical terrain, biomes, and continental topography.',
      icon: <InterestGeographyIcon size={34} />,
    },
    {
      id: 'interest-maps',
      name: 'Maps',
      domain: 'Spatial Cartography',
      desc: 'Coordinate projections, navigation grids, and boundary charts.',
      icon: <InterestMapsIcon size={34} />,
    },
    {
      id: 'interest-geopolitics',
      name: 'Geopolitics',
      domain: 'International Affairs',
      desc: 'Statecraft, historical borders, and global diplomatic dynamics.',
      icon: <InterestGeopoliticsIcon size={34} />,
    },
  ];

  return (
    <section id="profile" className={styles.profileContainer} aria-label="Siddhant Khandelwal Profile">
      {/* Discovered Ledger Card Container Attached to Hero */}
      <div className={styles.ledgerCard}>
          {/* 1. Header: Custom Voxel Avatar + Character Information */}
          <div className={styles.headerRow}>
            {/* Custom Pixel-Art Avatar with Idle Animation & Tap/Hover Interaction */}
            <div className={styles.avatarWrapper}>
              <div
                className={`${styles.avatarBox} ${styles.avatarIdle}`}
                onClick={toggleAvatarDetail}
                role="button"
                tabIndex={0}
                aria-label="Siddhant Khandelwal Character Avatar (Click to inspect status)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleAvatarDetail();
                  }
                }}
              >
                <span className={styles.statusDot} title="Player Status: Active" />
                <SiddhantAvatarSvg />
              </div>

              <span className={styles.avatarTapHint}>
                {avatarRevealed ? '[Tap to close]' : '[Tap avatar]'}
              </span>

              {/* Revealed Character Detail Popover */}
              {avatarRevealed && (
                <div className={styles.detailPopover} role="tooltip">
                  <div className={styles.popoverTitle}>
                    <span>SPAWN LOCATION</span>
                    <span className={styles.popoverCoords}>26.47°N, 76.72°E</span>
                  </div>
                  <p className={styles.popoverBody}>
                    Gangapur City, Rajasthan • Building towards Big Data & Data Engineering systems.
                  </p>
                </div>
              )}
            </div>

            {/* Character Information Column */}
            <div className={styles.identityCol}>
              <div className={styles.nameRow}>
                <h1 className={styles.nameHeading}>{profile.name}</h1>
                <span className={styles.coordinatesBadge}>
                  COORD: 26.47°N, 76.72°E
                </span>
              </div>

              {/* Status & Career Direction */}
              <div className={styles.statusRow}>
                <span className={styles.statusHighlight}>
                  Computer Science Engineering Student
                </span>
                <span className={styles.bulletDot}>•</span>
                <span className={styles.directionText}>
                  Direction: <strong style={{ color: 'var(--color-quartz)' }}>Data Engineering</strong>
                </span>
              </div>

              {/* Location & Academic Meta */}
              <div className={styles.locationRow}>
                <span className={styles.locationIcon}>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5zm0 7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="#78A94B"/>
                  </svg>
                </span>
                <span>Gangapur City, Rajasthan, India</span>
              </div>

              <div className={styles.institutionTag}>
                {educationMeta.degree} ({educationMeta.specialization}) • {educationMeta.institution}
              </div>
            </div>
          </div>

          {/* 2. Minecraft Editorial Statement Introduction */}
          <motion.div
            className={styles.introStatementBox}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          >
            <motion.p
              className={styles.introLine}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.15 }}
            >
              I&rsquo;m a <span className={styles.highlightGreen}>Computer Science Engineering</span> student interested in <span className={styles.highlightGreen}>Data Engineering</span>, software and building things with data.
            </motion.p>
            <motion.p
              className={styles.introLine}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.3 }}
            >
              Outside technology, I enjoy exploring <span className={styles.highlightQuartz}>geography</span>, <span className={styles.highlightQuartz}>maps</span>, <span className={styles.highlightQuartz}>countries</span> and <span className={styles.highlightGreen}>geopolitics</span>.
            </motion.p>
          </motion.div>

          {/* 3. Visual Representation of Interests (Data, Software, Geography, Maps, Geopolitics) */}
          <div className={styles.interestsSection}>
            <div className={styles.interestsHeader}>
              <span className={styles.interestsTitle}>AREAS OF INTEREST & INQUIRY</span>
              <span className={styles.interestsSub}>[5 EXPLORATION DOMAINS]</span>
            </div>

            <div className={styles.interestsGrid} role="list" aria-label="Siddhant's Core Interests">
              {interests.map((item) => (
                <div
                  key={item.id}
                  className={styles.interestCard}
                  onClick={() => soundEngine.playClick()}
                  role="listitem"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      soundEngine.playClick();
                    }
                  }}
                >
                  <div className={styles.interestIconBox}>
                    {item.icon}
                  </div>
                  <div className={styles.interestMeta}>
                    <h4 className={styles.interestName}>{item.name}</h4>
                    <span className={styles.interestDomain}>{item.domain}</span>
                    <p className={styles.interestDesc}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Action Buttons */}
          <div className={styles.actionsRow}>
            <a
              href="#projects"
              onClick={handleExploreClick}
              className="block-btn primary"
            >
              <span>EXPLORE BUILDS</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleGithubClick}
              className="block-btn"
            >
              <span>GITHUB</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
    </section>
  );
};
