import React from 'react';
import PropTypes from 'prop-types';
import styles from './SuggestModal.module.css';

// Import ViewModel để quản lý toàn bộ logic, state và event của SuggestModal
import { useSuggestModalViewModel } from '@viewmodel/HomePageViewModel/SuggestModalViewModel'; // hoặc dùng import tương đối nếu không có alias

const SuggestModal = ({ suggestions }) => {
  // Số lượng thẻ (card) suggestion hiển thị cùng lúc
  const visibleCount = 3;

  // Gọi ViewModel để lấy tất cả logic và state
  const {
    containerRef,    // ref để trỏ vào container chứa các card suggestion
    scrollLeft,      // hàm cuộn sang trái
    scrollRight,     // hàm cuộn sang phải
    handleFollow,    // hàm xử lý khi nhấn nút Follow
    handleClose,     // hàm xử lý khi đóng 1 suggestion
    handleAvatarClick, // hàm xử lý khi nhấn vào avatar
    transformX,      // giá trị dịch chuyển ngang (dùng cho CSS transform)
    scrollIndex,     // index hiện tại của card đầu tiên đang hiển thị
  } = useSuggestModalViewModel(suggestions, visibleCount);

  return (
    <div className={styles.suggestModal}>
      {/* Header của modal */}
      <div className={styles.header}>
        <h3>Suggestions for you</h3>
        <a href="#" className={styles.seeAll}>See all</a>
      </div>

      {/* Nút cuộn trái: chỉ hiện khi chưa ở đầu danh sách */}
      {scrollIndex > 0 && (
        <button className={`${styles.navBtn} ${styles.left}`} onClick={scrollLeft}>
          ‹
        </button>
      )}

      {/* Nút cuộn phải: chỉ hiện khi chưa ở cuối danh sách */}
      {scrollIndex < suggestions.length - visibleCount && (
        <button className={`${styles.navBtn} ${styles.right}`} onClick={scrollRight}>
          ›
        </button>
      )}

      {/* Container cuộn ngang chứa các suggestion card */}
      <div
        className={styles.scrollContainer}
        ref={containerRef} // gắn ref để ViewModel điều khiển cuộn
        style={{ transform: transformX }} // áp dụng dịch chuyển ngang
      >
        {suggestions.map((user, index) => (
          <div key={index} className={styles.suggestionCard}>
            {/* Nút đóng suggestion */}
            <button
              className={styles.closeBtn}
              onClick={() => handleClose(user.username)}
            >
              ×
            </button>

            {/* Avatar người dùng - có thể click để xem profile */}
            <img
              src={user.avatarUrl}
              alt={user.username}
              className={styles.avatar}
              onClick={() => handleAvatarClick(user.username)}
              style={{ cursor: 'pointer' }}
            />

            {/* Tên người dùng */}
            <div className={styles.username}>{user.username}</div>

            {/* Mô tả ngắn */}
            <div className={styles.description}>{user.description}</div>

            {/* Nút Follow */}
            <button
              className={styles.followBtn}
              onClick={() => handleFollow(user.username)}
            >
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Kiểm tra kiểu dữ liệu của props
SuggestModal.propTypes = {
  suggestions: PropTypes.arrayOf(
    PropTypes.shape({
      avatarUrl: PropTypes.string.isRequired,
      username: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default SuggestModal;
