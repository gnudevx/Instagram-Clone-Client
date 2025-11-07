import React from 'react';
import PropTypes from 'prop-types';
import styles from './CreateNewPostHeader.module.css';
import { FaArrowLeft } from 'react-icons/fa';

/**
 * Component CreateNewPostHeader: Header cho modal tạo bài đăng mới.
 * Hiển thị tiêu đề và các nút điều hướng/đóng tùy theo 'step' hiện tại.
 *
 * Props:
 * @param {string} step - Bước hiện tại ('select', 'crop', 'preview').
 * @param {function} onBack - Xử lý khi click nút "Quay lại".
 * @param {function} onNext - Xử lý khi click nút "Tiếp theo".
 * @param {function} onCloseCreateNewPost - Xử lý khi click nút "Đóng".
 */
const CreateNewPostHeader = ({ step, onBack, onNext }) => {
  return (
    <div className={styles['createNewPostHeader__wrapper']}>
      <div className={styles['createNewPostHeader__back']} onClick={onBack}>
        {step !== 'select' && <FaArrowLeft />}
      </div>
      <div className={styles['createNewPostHeader__content']}>
        {step === 'crop' ? 'Crop' : 'Create new post'}
      </div>
      <div className={styles['createNewPostHeader__next']} onClick={onNext}>
        {step !== 'select' && <span>Next</span>}
      </div>
    </div>
  );
};

// Định nghĩa PropTypes cho các props.
CreateNewPostHeader.propTypes = {
  step: PropTypes.oneOf(['select', 'crop', 'preview']).isRequired,
  onBack: PropTypes.func, // Optional cho bước 'select'
  onNext: PropTypes.func, // Optional cho bước 'preview'
};

export default CreateNewPostHeader;
