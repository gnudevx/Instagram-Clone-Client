import React from 'react';
import PropTypes from 'prop-types';
import {
  FiHeart,
  FiMessageCircle,
  FiSend,
  FiBookmark
} from 'react-icons/fi';
import styles from './PostCommentFooter.module.css';

const PostCommentFooter = ({
  post,
  isHeartClicked,
  setIsHeartClicked,
  isBookmarked,
  setIsBookmarked,
  commentInputRef,
  setIsShareModalOpen
}) => {
  return (
    <div className={styles.footerSection}>
      <div className={styles.iconRow}>
        <FiHeart
          className={`${styles.footerIcon} ${isHeartClicked ? styles.liked : ''}`}
          onClick={() => setIsHeartClicked(!isHeartClicked)}
        />
        <FiMessageCircle
          className={styles.footerIcon}
          onClick={() => commentInputRef.current?.focus()}
        />
        <FiSend
          className={styles.footerIcon}
          onClick={() => setIsShareModalOpen(true)}
        />
        <div className={styles.spacer}></div>
        <FiBookmark
          className={`${styles.footerIcon} ${isBookmarked ? styles.bookmarked : ''}`}
          onClick={() => setIsBookmarked(!isBookmarked)}
        />
      </div>
      <div className={styles.timeText}>{post.time}</div>
    </div>
  );
};

PostCommentFooter.propTypes = {
  post: PropTypes.object.isRequired,
  isHeartClicked: PropTypes.bool.isRequired,
  setIsHeartClicked: PropTypes.func.isRequired,
  isBookmarked: PropTypes.bool.isRequired,
  setIsBookmarked: PropTypes.func.isRequired,
  commentInputRef: PropTypes.object.isRequired,
  setIsShareModalOpen: PropTypes.func.isRequired,
};

export default PostCommentFooter;

