import React from 'react';
import PropTypes from 'prop-types';
import styles from './StoryHighlightItem.module.css';

// Component StoryHighlightItem: Hiển thị một mục highlight story trên profile.
const StoryHighlightItem = ({
  imageUrl, // URL của ảnh highlight
  caption, // Chú thích dưới ảnh
  hasGradientBorder = true, // Cờ để kiểm soát viền gradient
  onClick, // Hàm xử lý khi nhấp vào highlight
}) => {
  // Định nghĩa các lớp CSS cho viền highlight, có thể là gradient hoặc không.
  const storyBorderClasses = [
    styles['story-highlight__border'],
    hasGradientBorder
      ? styles['story-highlight__border--gradient']
      : styles['story-highlight__border--no-gradient'],
  ].join(' ');

  return (
    // Nút hiển thị ảnh StoryHighlight và tên của StoryHighlight đó .
    <button className={styles['story-highlight']} onClick={onClick}>
      <div className={storyBorderClasses}>
        <div className={styles['story-highlight__content']}>
          <img src={imageUrl} alt={caption} className={styles['story-highlight__avatar']} />
        </div>
      </div>
      <div className={styles['story-highlight__caption']}>{caption}</div>
    </button>
  );
};

// Định nghĩa PropTypes cho các props của component.
StoryHighlightItem.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  caption: PropTypes.string,
  hasGradientBorder: PropTypes.bool,
  onClick: PropTypes.func,
};

export default StoryHighlightItem;