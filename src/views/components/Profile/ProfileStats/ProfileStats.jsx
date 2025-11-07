import React from 'react';
import styles from './ProfileStats.module.css';
import PropTypes from 'prop-types';

/**
 * @component ProfileStats
 * @description
 * Hiển thị các thống kê của người dùng bao gồm:
 * - Số lượng bài viết (posts)
 * - Người theo dõi (followers)
 * - Đang theo dõi (following)
 *
 * Component con của `ProfilePage`
 *
 * @param {number} posts - Số lượng bài viết đã đăng
 * @param {number} followers - Số lượng người theo dõi
 * @param {number} following - Số lượng người đang theo dõi
 */
const ProfileStats = ({ posts, followers, following }) => {
  return (
    <div className={styles.stats}>
      {/* Số bài viết */}
      <div className={styles.stats__item}>
        <span className={styles.stats__number}>{posts}</span>
        <span className={styles.stats__label}>posts</span>
      </div>

      {/* Số người theo dõi */}
      <div className={styles.stats__item}>
        <span className={styles.stats__number}>{followers}</span>
        <span className={styles.stats__label}>followers</span>
      </div>

      {/* Số người đang theo dõi */}
      <div className={styles.stats__item}>
        <span className={styles.stats__number}>{following}</span>
        <span className={styles.stats__label}>following</span>
      </div>
    </div>
  );
};

// Kiểm tra kiểu dữ liệu đầu vào
ProfileStats.propTypes = {
  posts: PropTypes.number.isRequired,
  followers: PropTypes.number.isRequired,
  following: PropTypes.number.isRequired,
};

export default ProfileStats;
