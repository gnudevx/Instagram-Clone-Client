// file: components/CreateNewPost/PreviewView/PreviewView.jsx
import React from 'react';
import styles from './PreviewView.module.css';
import CreatePostFormRightPanel from '@/views/pages/CreateNewPostPage/CreatePostFormRightPanel/CreatePostFormRightPanel';
import PropTypes from 'prop-types';

const PreviewView = ({ currentItem, selectedItems, prevMedia, nextMedia }) => {
  console.log('Previews', selectedItems);
  return (
    // Layout chính: Dùng Flexbox để chia hai cột
    <div className={styles['create-post-preview-layout']}>
      {/* CỘT TRÁI: HIỂN THỊ ẢNH PREVIEW */}
      <div className={styles['image-preview-container']}>
        <img
          src={currentItem.cachedCroppedUrl || currentItem.url}
          alt="Post preview"
          className={styles['preview-image']}
        />

        {/* Nút điều hướng chỉ hiển thị khi có nhiều hơn 1 ảnh */}
        {selectedItems.length > 1 && (
          <>
            <button className={`${styles.navButton} ${styles.left}`} onClick={prevMedia}>
              ‹
            </button>
            <button className={`${styles.navButton} ${styles.right}`} onClick={nextMedia}>
              ›
            </button>
          </>
        )}
      </div>

      {/* CỘT PHẢI: FORM THÔNG TIN BÀI ĐĂNG */}
      <div className={styles['create-post-preview-right']}>
        <CreatePostFormRightPanel
          user={{
            username: 'quangthanh6a12025',
            avatarUrl: 'https://i.pravatar.cc/300?u=quangthanh6a12025',
          }}
        />
      </div>
    </div>
  );
};

PreviewView.propTypes = {
  // Yêu cầu phải có item hiện tại để hiển thị
  currentItem: PropTypes.object.isRequired,
  // Mảng các item để biết có cần slider hay không
  selectedItems: PropTypes.array.isRequired,
  // Các hàm điều hướng
  prevMedia: PropTypes.func.isRequired,
  nextMedia: PropTypes.func.isRequired,
};

export default PreviewView;
