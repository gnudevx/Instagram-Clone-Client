import React from 'react';
import PropTypes from 'prop-types';
import styles from './AvatarStack.module.css';

// Component AvatarStack: Hiển thị một hoặc nhiều avatar chồng lên nhau.
const AvatarStack = ({ avatars = [] }) => {
  // Trả về null nếu avatars không phải là mảng.
  if (!Array.isArray(avatars)) return null;

  // Hiển thị tối đa 2 avatar cuối cùng nếu có nhiều hơn 2.
  const visibleAvatars = avatars.length > 2 ? avatars.slice(-2) : avatars;

  return (
    // Container chính cho nhóm avatar.
    <div className={styles.stack}>
      {/* Duyệt và hiển thị từng avatar. */}
      {visibleAvatars.map((avatar, index) => (
        <img
          key={index}
          src={avatar}
          alt="avatar"
          // Áp dụng class 'single' hoặc 'multi' và 'diagonal' tùy thuộc số lượng và vị trí.
          className={`${styles.avatar} ${styles[avatars.length === 1 ? 'single' : 'multi']} ${index === 1 ? styles.diagonal : ''}`}
        />
      ))}
    </div>
  );
};

// Định nghĩa PropTypes để kiểm tra kiểu dữ liệu cho props.
AvatarStack.propTypes = {
  avatars: PropTypes.arrayOf(PropTypes.string),
};

export default AvatarStack;
