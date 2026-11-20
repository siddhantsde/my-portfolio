import React, { useState } from 'react';
import styles from './ContactSection.module.css';
import { SectionShell } from '../../components/SectionShell/SectionShell';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { soundEngine } from '../../utils/sound';

export const ContactSection: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    soundEngine.playBlockPlace();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleScrollToSpawn = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <SectionShell
      id="contact"
      index="07"
      title="EXIT PORTAL"
    >
      <div className={styles.portalWrapper}>
        {/* Left: Contact Text and Action Buttons */}
        <div className={styles.textContent}>
          <div className={styles.headingArea}>
            <h3 className={styles.mainQuestion}>Found what you were looking for?</h3>
            <p className={styles.buildInvite}>Let&rsquo;s build something interesting.</p>
            <p className={styles.portalDesc}>
              Always open to conversations around data engineering, pipeline design, query optimization, and technical collaborations.
            </p>
          </div>

          <div className={styles.linksGrid}>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playBlockPlace()}
              className="block-btn primary"
            >
              <span>GITHUB</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="block-btn"
            >
              <span>{copied ? 'COPIED! ✓' : 'COPY EMAIL'}</span>
            </button>

            <a
              href={`mailto:${profile.email}`}
              onClick={() => soundEngine.playClick()}
              className="block-btn"
            >
              <span>SEND EMAIL ↗</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="block-btn"
            >
              <span>LINKEDIN ↗</span>
            </a>

            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                soundEngine.playClick();
                alert('Résumé is currently being updated. Please connect via email or GitHub.');
              }}
              className="block-btn"
            >
              <span>RÉSUMÉ ↗</span>
            </a>
          </div>
        </div>

        {/* Right: Compact Ambient End Portal Illustration */}
        <div className={styles.endPortalChamber} title="The End Portal">
          <svg className={styles.endPortalSvg} viewBox="0 0 100 100" fill="none">
            {/* Outer Deep Endstone Frame */}
            <rect width="100" height="100" fill="#1A1C16" />

            {/* End Stone Top, Bottom, Left, Right Frame Blocks */}
            {/* Corner Frames */}
            <rect x="3" y="3" width="22" height="22" fill="#D2CF9E" stroke="#8E8B62" strokeWidth="1" />
            <rect x="75" y="3" width="22" height="22" fill="#D2CF9E" stroke="#8E8B62" strokeWidth="1" />
            <rect x="3" y="75" width="22" height="22" fill="#D2CF9E" stroke="#8E8B62" strokeWidth="1" />
            <rect x="75" y="75" width="22" height="22" fill="#D2CF9E" stroke="#8E8B62" strokeWidth="1" />

            {/* Edge Frames */}
            <rect x="29" y="3" width="42" height="22" fill="#C5C292" stroke="#827F58" strokeWidth="1" />
            <rect x="29" y="75" width="42" height="22" fill="#C5C292" stroke="#827F58" strokeWidth="1" />
            <rect x="3" y="29" width="22" height="42" fill="#C5C292" stroke="#827F58" strokeWidth="1" />
            <rect x="75" y="29" width="22" height="42" fill="#C5C292" stroke="#827F58" strokeWidth="1" />

            {/* Inset Glowing Eyes of Ender */}
            {/* Top Eye */}
            <circle cx="50" cy="14" r="5" fill="#195433" stroke="#48C77F" strokeWidth="1.5" />
            <rect x="49" y="12" width="2" height="4" fill="#0C2416" />

            {/* Bottom Eye */}
            <circle cx="50" cy="86" r="5" fill="#195433" stroke="#48C77F" strokeWidth="1.5" />
            <rect x="49" y="84" width="2" height="4" fill="#0C2416" />

            {/* Left Eye */}
            <circle cx="14" cy="50" r="5" fill="#195433" stroke="#48C77F" strokeWidth="1.5" />
            <rect x="13" y="48" width="2" height="4" fill="#0C2416" />

            {/* Right Eye */}
            <circle cx="86" cy="50" r="5" fill="#195433" stroke="#48C77F" strokeWidth="1.5" />
            <rect x="85" y="48" width="2" height="4" fill="#0C2416" />

            {/* Starry Animated Void Gateway */}
            <rect x="25" y="25" width="50" height="50" fill="#040209" stroke="#161224" strokeWidth="1" />
            {/* Shimmering Portal Stars */}
            <circle cx="34" cy="38" r="1.5" fill="#78A94B">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="62" cy="35" r="1.2" fill="#93E1D8">
              <animate attributeName="opacity" values="1;0.3;1" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="48" cy="52" r="1.8" fill="#B388EB">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="68" cy="62" r="1.2" fill="#E8E5D9">
              <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="36" cy="65" r="1.5" fill="#78A94B">
              <animate attributeName="opacity" values="0.2;0.9;0.2" dur="2.2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      </div>

      {/* Footer Minimalist Bar */}
      <footer className={styles.footerBar}>
        <div>
          <span>{profile.name} // MINECRAFT-INSPIRED EDITORIAL BRUTALISM</span>
        </div>
        <button
          type="button"
          onClick={handleScrollToSpawn}
          className={styles.backToSpawnBtn}
          aria-label="Return to Spawn Point"
        >
          [RETURN TO SPAWN ▲]
        </button>
      </footer>
    </SectionShell>
  );
};
