import React from 'react';
import styles from './SectionShell.module.css';

interface SectionShellProps {
  id: string;
  index: string;
  title: string;
  tag?: string;
  children: React.ReactNode;
}

export const SectionShell: React.FC<SectionShellProps> = ({
  id,
  index,
  title,
  tag,
  children,
}) => {
  return (
    <section id={id} className={`section-anchor ${styles.sectionShell}`} aria-label={title}>
      <div className={styles.headerArea}>
        <div className={styles.titleGroup}>
          <span className={styles.sectionIndex}>[{index}]</span>
          <h2 className={styles.sectionTitle}>{title}</h2>
        </div>
        {tag && <span className={styles.subTag}>{tag}</span>}
      </div>

      <div className={styles.contentWrapper}>
        {children}
      </div>
    </section>
  );
};
