import React from 'react';
import styles from './RightbarItem.module.css';
import { LuBadgeCheck } from 'react-icons/lu';
import PropTypes from 'prop-types';
import StoryHighlightItem from './../../StoryHighlights/StoryHighlightItem/StoryHighlightItem';

/**
 * @component RightBarItem
 * Hiển thị thông tin user cơ bản được sử dụng ở @component RightBar.
 *
 * @param {String} image - Hình ảnh user.
 * @param {String} username - Tên đăng nhập user.
 * @param {String} content - Nội dung bên dưới username. Như là fullname, suggestedReason (Lí do được gợi ý ở Rightbar).
 * @param {Bool} isFamous - Kiểm tra user có nổi tiếng ko?
 * @param {Node} buttonText - Icon bên phải của component này.
 * @param {Function} onClick - Event khi click.
 * @param {Bool} isStory - Dùng ở SearchPage để check xem user được tìm kiếm có story hay ko?
 */
const RightBarItem = ({
  image,
  username,
  content,
  isFamous = false,
  buttonText,
  onClickIcon,
  isStory = false,
  onNavigateProfile,
}) => {
  return (
    <div className={styles['rightbar-item']}>
      {/* Avatar */}
      <div className={styles['rightbar-item__avatar']} onClick={onNavigateProfile}>
        <StoryHighlightItem imageUrl={image} hasGradientBorder={isStory} />
      </div>

      {/* Info: Chính giữa */}
      <div className={styles['rightbar-item__content']}>
        <div className={styles['rightbar-item__info']}>
          {/* User name */}
          <div className={styles['rightbar-item__info-username']} onClick={onNavigateProfile}>
            <p>{username}</p>
            {isFamous && (
              <span className={styles['rightbar-item__info-verify']}>
                <LuBadgeCheck color="blue" size={14} />
              </span>
            )}
          </div>
          {/* Content */}
          <span className={styles['rightbar-item__info-content']}>{content}</span>
        </div>

        {/* Icon */}
        <div className={styles['rightbar-item__button']} onClick={onClickIcon}>
          {buttonText}
        </div>
      </div>
    </div>
  );
};
RightBarItem.propTypes = {
  image: PropTypes.string.isRequired,
  username: PropTypes.string.isRequired,
  content: PropTypes.string,
  isFamous: PropTypes.bool,
  buttonText: PropTypes.node,
  onClickIcon: PropTypes.func,
  isStory: PropTypes.bool,
  onNavigateProfile: PropTypes.func,
};
export default RightBarItem;
