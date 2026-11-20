import React, { useState } from 'react';
import styles from './EducationSection.module.css';
import { SectionShell } from '../../components/SectionShell/SectionShell';
import { PORTFOLIO_DATA, AcademicMilestone } from '../../data/portfolio';
import { soundEngine } from '../../utils/sound';

export const EducationSection: React.FC = () => {
  const { academicMilestones, educationMeta } = PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState<string>('m3-btech');

  const selectedMilestone =
    academicMilestones.find((m) => m.id === activeId) || academicMilestones[2];

  const handleMarkerClick = (m: AcademicMilestone) => {
    soundEngine.playBlockPlace();
    setActiveId(m.id);
  };

  return (
    <SectionShell
      id="education"
      index="06"
      title="ACHIEVEMENT LOG"
    >
      <div className={styles.educationBox}>
        <div className={styles.terrainHeader}>
          <div className={styles.terrainTitle}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <polygon points="8,2 14,8 14,14 2,14 2,8" fill="#588034" stroke="#78A94B" strokeWidth="1" />
              <rect x="7" y="10" width="2" height="4" fill="#8A7259" />
            </svg>
            <span>ACADEMIC TERRAIN ELEVATION</span>
          </div>
          <span className={styles.terrainHint}>[SELECT MILESTONE TO INSPECT]</span>
        </div>

        {/* Horizontal Voxel Landscape Artwork */}
        <div className={styles.terrainGraphicWrapper}>
          <svg
            className={styles.terrainSvg}
            viewBox="0 0 600 135"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Background grid guidelines */}
            <line x1="30" y1="25" x2="570" y2="25" stroke="rgba(232, 229, 217, 0.04)" strokeDasharray="4 4" />
            <line x1="30" y1="70" x2="570" y2="70" stroke="rgba(232, 229, 217, 0.04)" strokeDasharray="4 4" />
            <line x1="30" y1="110" x2="570" y2="110" stroke="rgba(232, 229, 217, 0.04)" strokeDasharray="4 4" />

            {/* Stepped Bedrock Base */}
            <polygon
              points="30,135 100,32 120,32 180,62 220,62 300,92 320,92 380,72 420,72 500,52 520,52 570,72 570,135"
              fill="#181B15"
            />

            {/* Dirt Strata Layer */}
            <polygon
              points="30,135 100,42 120,42 180,72 220,72 300,102 320,102 380,82 420,82 500,62 520,62 570,82 570,135"
              fill="#3D2F22"
            />

            {/* Dirt Block Highlights */}
            <path
              d="M30 135 L100 32 L120 32 L180 62 L220 62 L300 92 L320 92 L380 72 L420 72 L500 52 L520 52 L570 72"
              stroke="#5E4C38"
              strokeWidth="10"
              fill="none"
            />

            {/* Top Grass Surface with Stepped Fringe */}
            <path
              d="M30 135 L100 32 L120 32 L180 62 L220 62 L300 92 L320 92 L380 72 L420 72 L500 52 L520 52 L570 72"
              stroke="#78A94B"
              strokeWidth="4"
              fill="none"
            />

            {/* Connecting Route Line */}
            <path
              className={styles.routePath}
              d="M110 32 L200 62 L310 92 L400 72 L510 52"
            />

            {/* Milestone 1: Class 10 (Summit, 95%) */}
            <g
              className={styles.milestoneInteractive}
              onClick={() => handleMarkerClick(academicMilestones[0])}
              transform="translate(110, 32)"
            >
              <rect
                x="-12"
                y="-12"
                width="24"
                height="24"
                fill="#78A94B"
                stroke={activeId === 'm1-class10' ? '#FFFFFF' : '#4E7E36'}
                strokeWidth={activeId === 'm1-class10' ? 2 : 1}
              />
              <rect x="-10" y="-10" width="20" height="4" fill="#9CD85E" />
              <rect x="-12" y="2" width="24" height="10" fill="#5E4C38" />

              <text x="0" y="-18" textAnchor="middle" fill="#FFFFFF" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
                95%
              </text>
              <text x="0" y="26" textAnchor="middle" fill="#9CD85E" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
                CLASS 10
              </text>
              <text x="0" y="38" textAnchor="middle" fill="#BAB8AC" fontFamily="var(--font-body)" fontStyle="italic" fontSize="9">
                &ldquo;Academic peak.&rdquo;
              </text>
            </g>

            {/* Milestone 2: Class 12 (Valley dip, 67%) */}
            <g
              className={styles.milestoneInteractive}
              onClick={() => handleMarkerClick(academicMilestones[1])}
              transform="translate(310, 92)"
            >
              <rect
                x="-12"
                y="-12"
                width="24"
                height="24"
                fill="#5A5C54"
                stroke={activeId === 'm2-class12' ? '#FFFFFF' : '#3E403A'}
                strokeWidth={activeId === 'm2-class12' ? 2 : 1}
              />
              <rect x="-10" y="-10" width="20" height="4" fill="#8A8C82" />
              <rect x="-12" y="2" width="24" height="10" fill="#4A3D2F" />

              <text x="0" y="-18" textAnchor="middle" fill="#E8A938" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
                67%
              </text>
              <text x="0" y="26" textAnchor="middle" fill="#E8A938" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
                CLASS 12
              </text>
              <text x="0" y="38" textAnchor="middle" fill="#BAB8AC" fontFamily="var(--font-body)" fontStyle="italic" fontSize="9">
                &ldquo;Unexpected plot twist.&rdquo;
              </text>
            </g>

            {/* Milestone 3: B.Tech Engineering (Rising Plateau, 7.7 CGPA) */}
            <g
              className={styles.milestoneInteractive}
              onClick={() => handleMarkerClick(academicMilestones[2])}
              transform="translate(510, 52)"
            >
              <rect
                x="-12"
                y="-12"
                width="24"
                height="24"
                fill="#4D7E44"
                stroke={activeId === 'm3-btech' ? '#FFFFFF' : '#2F5428'}
                strokeWidth={activeId === 'm3-btech' ? 2 : 1}
              />
              <rect x="-10" y="-10" width="20" height="4" fill="#78A94B" />
              <rect x="-12" y="2" width="24" height="10" fill="#5E4C38" />

              <text x="0" y="-18" textAnchor="middle" fill="#9CD85E" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700">
                7.7 CGPA
              </text>
              <text x="0" y="26" textAnchor="middle" fill="#9CD85E" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
                B.TECH (SEM 6)
              </text>
              <text x="0" y="38" textAnchor="middle" fill="#BAB8AC" fontFamily="var(--font-body)" fontStyle="italic" fontSize="9">
                &ldquo;Still progressing.&rdquo;
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Milestone Context Detail */}
        <div className={styles.milestoneStory}>
          <div className={styles.storyTop}>
            <div className={styles.storyLevel}>
              <span>{selectedMilestone.level}</span>
              <span className={styles.storyScore}>({selectedMilestone.result})</span>
            </div>
            <span className={styles.storyAnnotation}>[{selectedMilestone.annotation}]</span>
          </div>

          <p className={styles.storyNote}>
            {selectedMilestone.note} (System: {selectedMilestone.system})
          </p>
        </div>

        {/* Academic Meta Footer */}
        <div className={styles.metaFooter}>
          <div className={styles.collegeCol}>
            <span className={styles.degreeTitle}>
              {educationMeta.degree} — {educationMeta.specialization}
            </span>
            <span className={styles.collegeName}>
              {educationMeta.institution}, {educationMeta.location}
            </span>
          </div>

          <span className={styles.batchTag}>BATCH: {educationMeta.batch}</span>
        </div>
      </div>
    </SectionShell>
  );
};
