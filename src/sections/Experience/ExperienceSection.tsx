import React from 'react';
import styles from './ExperienceSection.module.css';
import { SectionShell } from '../../components/SectionShell/SectionShell';

export const ExperienceSection: React.FC = () => {
  return (
    <SectionShell
      id="experience"
      index="03"
      title="PROGRESSION"
    >
      <div className={styles.progressionContainer}>
        <div className={styles.timelineTrack}>
          {/* Card 01: REGex Software */}
          <div className={`${styles.experienceCard} ${styles.activeCard}`}>
            <div className={styles.cardHeader}>
              {/* Iron Advancement Frame */}
              <div className={`${styles.advancementFrame} ${styles.advancementFrameIron}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  {/* Minecraft Iron Pickaxe / Gear Pixel Icon */}
                  <rect x="4" y="4" width="4" height="4" fill="#E8E5D9" />
                  <rect x="8" y="4" width="8" height="4" fill="#B4BAAE" />
                  <rect x="16" y="4" width="4" height="4" fill="#E8E5D9" />
                  <rect x="6" y="8" width="12" height="4" fill="#999B92" />
                  <rect x="10" y="12" width="4" height="8" fill="#78A94B" />
                  <rect x="10" y="20" width="4" height="2" fill="#5E6957" />
                </svg>
              </div>

              {/* Title & Metadata */}
              <div className={styles.headerTextCol}>
                <div className={styles.roleRow}>
                  <h3 className={styles.roleTitle}>Data Engineering Intern</h3>
                  <span className={styles.periodPill}>Joined September 2026</span>
                </div>
                <div className={styles.orgRow}>
                  <span className={styles.orgName}>@REGex Software</span>
                </div>
              </div>
            </div>

            {/* Status Banner */}
            <div className={styles.statusBadgeRow}>
              <div className={styles.statusBadgeActive}>
                <span className={styles.pulseDot} />
                [STATUS: ACTIVE TRAINING PHASE]
              </div>
            </div>

            {/* Description */}
            <p className={styles.cardBody}>
              Learning Data Engineering and Big Data technologies through structured training.
            </p>

            {/* Footer Metadata */}
            <div className={styles.cardFooter}>
              <div className={styles.locationMeta}>
                <span className={styles.locationIcon}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect x="4" y="1" width="4" height="4" fill="#78A94B" />
                    <rect x="3" y="2" width="6" height="4" fill="#78A94B" />
                    <rect x="5" y="6" width="2" height="3" fill="#78A94B" />
                    <rect x="5" y="9" width="2" height="2" fill="#5E6957" />
                  </svg>
                </span>
                Location: Jaipur / Remote
              </div>
              <span className={styles.advancementTag}>[TIER: INTERNSHIP]</span>
            </div>
          </div>

          {/* Card 02: Infosys */}
          <div className={`${styles.experienceCard} ${styles.goldCard}`}>
            <div className={styles.cardHeader}>
              {/* Gold Advancement Frame */}
              <div className={`${styles.advancementFrame} ${styles.advancementFrameGold}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  {/* Minecraft Golden Star / Enterprise Crest Icon */}
                  <rect x="10" y="2" width="4" height="4" fill="#F5DA52" />
                  <rect x="6" y="6" width="12" height="4" fill="#F5DA52" />
                  <rect x="2" y="10" width="20" height="4" fill="#E5B842" />
                  <rect x="6" y="14" width="12" height="4" fill="#C29B2D" />
                  <rect x="10" y="18" width="4" height="4" fill="#9E7E14" />
                </svg>
              </div>

              {/* Title & Metadata */}
              <div className={styles.headerTextCol}>
                <div className={styles.roleRow}>
                  <h3 className={styles.roleTitle}>Systems Engineer</h3>
                  <span className={styles.periodPill}>Campus Placement Selection</span>
                </div>
                <div className={styles.orgRow}>
                  <span className={styles.orgNameGold}>@Infosys</span>
                </div>
              </div>
            </div>

            {/* Status Banner */}
            <div className={styles.statusBadgeRow}>
              <div className={styles.statusBadgeGold}>
                [STATUS: CAMPUS SELECTION // OFFER PENDING]
              </div>
            </div>

            {/* Description */}
            <p className={styles.cardBody}>
              Selected through on-campus recruitment at Poornima College of Engineering. Official offer letter pending; expected deployment at Infosys Mysore Campus.
            </p>

            {/* Footer Metadata */}
            <div className={styles.cardFooter}>
              <div className={styles.locationMeta}>
                <span className={styles.locationIcon}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect x="4" y="1" width="4" height="4" fill="#E5B842" />
                    <rect x="3" y="2" width="6" height="4" fill="#E5B842" />
                    <rect x="5" y="6" width="2" height="3" fill="#E5B842" />
                    <rect x="5" y="9" width="2" height="2" fill="#9E7E14" />
                  </svg>
                </span>
                Location: Mysore, Karnataka
              </div>
              <span className={styles.advancementTag}>[TIER: FULL-TIME CAREER]</span>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};
