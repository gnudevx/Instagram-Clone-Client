import React from 'react';
import EmptyState from '../../components/EmptyState/EmptyState';
import {ArchiveLayout} from '@/views/layouts/ArchiveLayout/ArchiveLayout';
import styles from './ArchivePage.module.css';

// Icon mũi tên quay lại (cho header)
const BackArrowIcon = (props) => (
  <svg
    {...props}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const ArchivePage = () => {
  return (
    <ArchiveLayout>
      <div className={styles.archivePageContainer}>
        {/* Header */}
        <header className={styles.header}>
          <button className={styles.backButton}>
            <BackArrowIcon className={styles.headerIcon} />
          </button>
          <h1 className={styles.headerTitle}>Archive</h1>
        </header>

        {/* Navigation/Tabs */}
        <nav className={styles.navigation}>
          <div className={styles.navItemActive}>STORIES</div>
          {/* Có thể thêm các tab khác ở đây nếu cần */}
        </nav>

        {/* Main Content Area - chứa EmptyState */}
        <main className={styles.mainContent}>
          <EmptyState
            icon={BackArrowIcon}
            heading="Add to your story"
            description="Keep your stories in your archive after they disappear, so you can look back on your memories. Only you can see what's in your archive."
          />
        </main>
      </div>
    </ArchiveLayout>
  );
};

export default ArchivePage;
