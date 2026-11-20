import React from 'react';
import styles from './ProjectsSection.module.css';
import { SectionShell } from '../../components/SectionShell/SectionShell';
import { PORTFOLIO_DATA, ProjectItem } from '../../data/portfolio';
import { AnalyticsVoxelBuild, HerbalGardenVoxelBuild, CodoriumVoxelBuild } from './ProjectVisuals';
import { BlockBreak } from '../../components/BlockBreak/BlockBreak';
import { soundEngine } from '../../utils/sound';

export const ProjectsSection: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;

  const renderVisual = (type: ProjectItem['visualType']) => {
    switch (type) {
      case 'analytics':
        return <AnalyticsVoxelBuild />;
      case 'garden':
        return <HerbalGardenVoxelBuild />;
      case 'codorium':
        return <CodoriumVoxelBuild />;
      default:
        return null;
    }
  };

  const getVisualColors = (type: ProjectItem['visualType']) => {
    switch (type) {
      case 'analytics':
        return ['#78A94B', '#9CD85E', '#4AEDD9', '#D49942', '#20251C'];
      case 'garden':
        return ['#78A94B', '#5A4532', '#7A4E39', '#93CE5E', '#3D2E20'];
      case 'codorium':
        return ['#60A5FA', '#3B82F6', '#1E293B', '#93C5FD', '#E2E8F0'];
      default:
        return ['#78A94B', '#8A7259', '#999B92'];
    }
  };

  return (
    <SectionShell
      id="projects"
      index="02"
      title="BUILT BLOCKS"
    >
      <div className={styles.projectsStack}>
        {projects.map((proj) => (
          <article key={proj.id} className={styles.buildRow}>
            {/* Left: Custom Voxel Artwork wrapped with interactive BlockBreak */}
            <div className={styles.artworkCol} aria-label={`${proj.title} illustration (mineable)`}>
              <div className={styles.artworkContainer}>
                <BlockBreak
                  maxStages={4}
                  particleColors={getVisualColors(proj.visualType)}
                  showHint={true}
                  className={styles.breakWrapperBlock}
                >
                  {renderVisual(proj.visualType)}
                </BlockBreak>
              </div>
            </div>

            {/* Right: Project Information */}
            <div className={styles.infoCol}>
              <div className={styles.infoTop}>
                <div className={styles.badgeRow}>
                  <span className={styles.yearPill}>{proj.year}</span>
                  <span className={styles.categoryText}>{proj.category}</span>
                </div>

                <h3 className={styles.projectTitle}>{proj.title}</h3>
                <p className={styles.projectDesc}>{proj.description}</p>
              </div>

              <div className={styles.infoBottom}>
                <div className={styles.techStack}>
                  {proj.tech.map((t) => (
                    <span key={t} className={styles.techTag}>#{t}</span>
                  ))}
                </div>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className={styles.viewLink}
                    aria-label={`View ${proj.title} on GitHub`}
                  >
                    <span>VIEW BUILD ↗</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
};
