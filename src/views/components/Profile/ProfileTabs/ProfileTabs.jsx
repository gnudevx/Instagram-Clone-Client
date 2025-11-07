import React from 'react';
import PropTypes from 'prop-types';
import styles from './ProfileTabs.module.css';
import { MdOutlineGridOn } from 'react-icons/md';

import useProfileTabsViewModel from '@/viewmodels/ProfileViewModel/useProfileTabsViewModel';

/**
 * Component hiển thị các tab "Posts", "Saved", "Tagged" trong trang hồ sơ người dùng.
 * Sử dụng ViewModel để điều hướng tab và hiển thị nội dung tương ứng.
 *
 * @param {Object[]} userPosts - Danh sách bài viết của người dùng.
 * @param {Object[]} savedPosts - Danh sách bài viết đã lưu.
 * @param {Object[]} taggedPosts - Danh sách bài viết được gắn thẻ.
 * @returns {JSX.Element} Component giao diện tabs trong trang hồ sơ.
 */
const ProfileTabs = ({ userPosts = [], savedPosts = [], taggedPosts = [] }) => {
  const { currentTab, handleTabClick, renderTabContent, loaderRef, isLoading } =
    useProfileTabsViewModel({ userPosts, savedPosts, taggedPosts });

  return (
    <>
      {/* Thanh chuyển tab */}
      <div className={styles.tabs}>
        {/* Tab Posts */}
        <button
          className={`${styles.tabs__button} ${
            currentTab === 'profile' || currentTab === 'posts' ? styles['tabs__button--active'] : ''
          }`}
          onClick={() => handleTabClick('posts')}
        >
          <span className={styles.tabs__icon}>
            <MdOutlineGridOn size={16} />
          </span>
          <span className={styles.tabs__text}>POSTS</span>
        </button>

        {/* Tab Saved */}
        <button
          className={`${styles.tabs__button} ${
            currentTab === 'saved' ? styles['tabs__button--active'] : ''
          }`}
          onClick={() => handleTabClick('saved')}
        >
          <span className={styles.tabs__icon}>
            {/* Icon Save */}
            <svg fill="currentColor" height="12" viewBox="0 0 24 24" width="12" role="img">
              <polygon
                fill="none"
                points="20 21 12 13.44 4 21 4 3 20 3 20 21"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </span>
          <span className={styles.tabs__text}>SAVED</span>
        </button>

        {/* Tab Tagged */}
        <button
          className={`${styles.tabs__button} ${
            currentTab === 'tagged' ? styles['tabs__button--active'] : ''
          }`}
          onClick={() => handleTabClick('tagged')}
        >
          <span className={styles.tabs__icon}>
            {/* Icon Tagged */}
            <svg fill="currentColor" height="12" viewBox="0 0 24 24" width="12" role="img">
              <path
                d="M10.201 3.797 12 1.997l1.799 1.8a1.59 1.59 0 0 0 1.124.465h5.259A1.818 1.818 0 0 1 22 6.08v14.104a1.818 1.818 0 0 1-1.818 1.818H3.818A1.818 1.818 0 0 1 2 20.184V6.08a1.818 1.818 0 0 1 1.818-1.818h5.26a1.59 1.59 0 0 0 1.123-.465Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <path
                d="M18.598 22.002V21.4a3.949 3.949 0 0 0-3.948-3.949H9.495A3.949 3.949 0 0 0 5.546 21.4v.603"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <circle
                cx="12.072"
                cy="11.075"
                r="3.556"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </span>
          <span className={styles.tabs__text}>TAGGED</span>
        </button>
      </div>

      {/* Nội dung tab đang chọn */}
      <div className={styles['tab-content-wrapper']}>
        {renderTabContent()}
        {/* Div này được sử dụng để theo dõi khi người dùng cuộn đến cuối trang (dùng cho lazy loading) */}
        <div ref={loaderRef} style={{ height: '50px' }} />
        {/* Hiển thị trạng thái "Đang tải" khi đang lấy thêm dữ liệu */}
        {isLoading && <p style={{ textAlign: 'center' }}>Đang tải...</p>}
      </div>
    </>
  );
};

ProfileTabs.propTypes = {
  userPosts: PropTypes.array.isRequired,
  savedPosts: PropTypes.array.isRequired,
  taggedPosts: PropTypes.array.isRequired,
};

export default ProfileTabs;
