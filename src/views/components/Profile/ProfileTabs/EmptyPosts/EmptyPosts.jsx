import React from 'react';
import styles from './EmptyPosts.module.css';
import useEmptyPostsViewModel from '@/viewmodels/useEmptyPostsViewModel';
import CenteredModal from '@/views/components/CenteredModal/CenteredModal';
import CreateNewPostLayout from '@/views/layouts/CreateNewPostLayout/CreateNewPostLayout';

const EmptyPosts = () => {
  const { isModalOpen, handleOpenModal, handleCloseModal, layoutRef, handleModalClose } =
    useEmptyPostsViewModel();

  return (
    <div className={styles['empty-posts']}>
      <div className={styles['empty-posts__icon-wrapper']}>{/* icon */}</div>

      <h2 className={styles['empty-posts__title']}>Share Photos</h2>
      <p className={styles['empty-posts__description']}>
        When you share photos, they will appear on your profile.
      </p>

      <button className={styles['empty-posts__link']} onClick={handleOpenModal}>
        Share your first photo
      </button>

      <CenteredModal
        isOpen={isModalOpen}
        style={{ width: 'fit-content' }}
        onClose={handleModalClose}
      >
        <CreateNewPostLayout ref={layoutRef} onForceClose={handleCloseModal} />
      </CenteredModal>
    </div>
  );
};

export default EmptyPosts;
