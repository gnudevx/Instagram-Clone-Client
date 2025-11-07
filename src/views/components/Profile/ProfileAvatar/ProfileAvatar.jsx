import React from 'react';
import PropTypes from 'prop-types';
import styles from './ProfileAvatar.module.css';

const ProfileAvatar = ({ user, onOpenNoteModal, style = {} }) => {
  return (
    // Container chính của avatar, cho phép tùy chỉnh style từ props
    <div className={styles.profileHeader__avatar} style={style}>
      <div
        // Thêm class `hasStory` nếu user có story, và `noNewViewer` nếu không có người xem mới
        className={`${user.hasStory ? styles.hasStory : ''} ${
          user.newViewer === 0 ? styles.noNewViewer : ''
        }`}
      >
        {/* Ảnh đại diện của người dùng */}
        <img
          src={user.avatarUrl}
          alt="Profile"
          className={styles.profileHeader__avatarImg}
        />

        {/* Nút hoặc vùng mở modal Note */}
        <span
          className={styles.profileHeader__note}
          onClick={onOpenNoteModal}
        >
          Note...
        </span>
      </div>
    </div>
  );
};

// Định nghĩa kiểu dữ liệu cho props
ProfileAvatar.propTypes = {
  user: PropTypes.shape({
    hasStory: PropTypes.bool.isRequired,      // Có story hay không
    newViewer: PropTypes.number.isRequired,   // Số người xem mới story
    avatarUrl: PropTypes.string.isRequired,   // URL ảnh đại diện
  }).isRequired,
  onOpenNoteModal: PropTypes.func.isRequired, // Callback mở modal note
  style: PropTypes.object,                    // Style tùy chỉnh container ngoài
};

export default ProfileAvatar;
