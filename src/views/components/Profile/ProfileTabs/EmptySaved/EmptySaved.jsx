import React, { useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import CenteredModal from './../../../CenteredModal/CenteredModal';
import styles from './EmptySaved.module.css';

const EmptySaved = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles['saved-content']}>
      <div className={styles['saved-content__topRow']}>
        <p className={styles['saved-content__private-text']}>
          Only you can see what you&apos;ve saved
        </p>
        <button className={styles['saved-content__new-collection-button']} onClick={() => setIsModalOpen(true)}>
          + New Collection
        </button>
      </div>

      <div className={styles['saved-content__icon-wrapper']}>
        <svg aria-label="Save" role="img" viewBox="0 0 96 96" width="62" height="62" fill="currentColor">
          <title>Save</title>
          <circle cx="48" cy="48" r="47" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M66 68.685 49.006 51.657a1.42 1.42 0 0 0-2.012 0L30 68.685V27h36Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </div>

      <h2 className={styles['saved-content__title']}>Save</h2>
      <p className={styles['saved-content__description']}>
        Save photos and videos that you want to see again. No one is notified, and only you can
        see what you&apos;ve saved.
      </p>

      <CenteredModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className={styles['highlight-modal']}>
          <div className={styles['highlight-modal__title']}>
            <h3 className={styles['highlight-modal__titleText']}>New collection</h3>
            <button className={styles['highlight-modal__titleIcon']} onClick={() => setIsModalOpen(false)}>
              <IoCloseOutline size={24} />
            </button>
          </div>
          <input type="text" placeholder="Collection name" className={styles['highlight-modal__input']} />
          <button className={styles['highlight-modal__next-button']}>Next</button>
        </div>
      </CenteredModal>
    </div>
  );
};

export default EmptySaved;
