import React from 'react';
import styles from './Profile.module.css';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { soundEngine } from '../../utils/sound';

export const Profile: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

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

  return (
    <div className={styles.profileSection} aria-label="Player Identity">
      <div className={styles.profileContainer}>
        {/* Monogram and Core Identity */}
        <div className={styles.headerRow}>
          {/* 70px Square Block-inspired Monogram */}
          <div className={styles.monogramBlock} aria-label="Siddhant Khandelwal Monogram">
            <div className={styles.monogramAccentBar} />
            <div className={styles.monogramLetters}>
              <span>S</span>
              <span>K</span>
            </div>
            <div className={styles.monogramFooter}>
              <span>ID:01</span>
              <span>LVL:27</span>
            </div>
          </div>

          {/* Name & Titles */}
          <div className={styles.identityMeta}>
            <h1 className={styles.nameHeading}>{profile.name}</h1>
            
            <div className={styles.titleRow}>
              <span className={styles.roleTitle}>{profile.title}</span>
              <span className={styles.bulletDivider}>•</span>
              <span className={styles.locationMeta}>{profile.location}</span>
            </div>

            <div className={styles.educationTag}>
              {profile.educationShort}
            </div>
          </div>
        </div>

        {/* Short, honest intro copy */}
        <div className={styles.introBox}>
          <p className={styles.introCopy}>
            &ldquo;{profile.shortIntro}&rdquo;
          </p>
        </div>

        {/* Primary Action Buttons */}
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
    </div>
  );
};
