import React from 'react';
import PropTypes from 'prop-types';
import styles from './NotificationItem.module.css';
import AvatarStack from './../AvatarStack/AvatarStack';

// Component NotificationItem: Hiển thị một mục thông báo riêng lẻ.
const NotificationItem = ({
  avatars, // Mảng URL avatar để hiển thị nhiều avatar (nếu có)
  content, // Nội dung của thông báo
  time, // Thời gian của thông báo
  showButton, // Cờ kiểm soát việc hiển thị nút hành động
  buttonText, // Văn bản trên nút hành động
}) => {
  return (
    // Container chính của mỗi mục thông báo
    <div className={styles['notification-item']}>
      {/* Vùng hiển thị nhóm avatar */}
      <div className={styles['notification-item__avatar']}>
        <AvatarStack avatars={avatars} />
      </div>

      {/* Vùng nội dung và thời gian của thông báo */}
      <div className={styles['notification-item__content']}>
        {content} <span className={styles['notification-item__time']}>{time}</span>
      </div>

      {/* Nút hành động, chỉ hiển thị nếu 'showButton' là true */}
      {showButton && (
        <button
          className={`${styles['notification-item__button']} ${styles['notification-item__button--follow']}`}
        >
          {buttonText}
        </button>
      )}
    </div>
  );
};

// Định nghĩa PropTypes để kiểm tra kiểu dữ liệu cho các props.
NotificationItem.propTypes = {
  avatars: PropTypes.arrayOf(PropTypes.string).isRequired,
  content: PropTypes.node.isRequired,
  time: PropTypes.string.isRequired,
  showButton: PropTypes.bool,
  buttonText: PropTypes.string,
};

export default NotificationItem;
