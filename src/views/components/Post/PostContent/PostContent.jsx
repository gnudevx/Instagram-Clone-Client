import React from 'react';
import PropTypes from 'prop-types';
import styles from './PostContent.module.css';
import {
  FiChevronLeft,
  FiChevronRight,
  FiVolume2,
  FiVolumeX,
} from 'react-icons/fi';
import { usePostContentViewModel } from '@viewmodel/HomePageViewModel/PostViewModel/PostContentViewModel';

// Component hiển thị nội dung media (ảnh/video) trong một bài đăng
const PostContent = ({ media, onDoubleLike }) => {
  const {
    currentIndex,   // Chỉ số media hiện tại đang hiển thị
    muted,          // Trạng thái tắt tiếng của video
    videoRefs,      // Tham chiếu tới các thẻ video để điều khiển phát/tạm dừng
    toggleMute,     // Hàm bật/tắt tiếng
    handleVideoClick, // Hàm xử lý khi click vào video (dùng để play/pause)
    goToNext,       // Di chuyển tới media tiếp theo
    goToPrev,       // Di chuyển tới media trước đó
  } = usePostContentViewModel(media);

  // Nếu không có media hợp lệ thì không hiển thị gì
  if (!Array.isArray(media) || media.length === 0) return null;

  return (
    <div className={styles['home-page__post-carousel']}>
      {/* Hiển thị chỉ số vị trí hiện tại nếu có nhiều hơn 1 media */}
      {media.length > 1 && (
        <div className={styles['position-indicator']}>
          {currentIndex + 1}/{media.length}
        </div>
      )}

      {/* Nút điều hướng trái (chỉ hiện nếu không ở item đầu tiên) */}
      {media.length > 1 && currentIndex > 0 && (
        <button
          className={`${styles['arrow']} ${styles['left']}`}
          onClick={goToPrev}
        >
          <FiChevronLeft size={20} />
        </button>
      )}

      <div className={styles['home-page__post-slide-wrapper']}>
        {/* Wrapper chứa toàn bộ slide chuyển động ngang */}
        <div
          className={styles['home-page__post-slide-inner']}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {/* Duyệt qua từng media (ảnh hoặc video) */}
          {media.map((item, index) => (
            <div className={styles['home-page__post-media-item']} key={index}>
              {item.type === 'image' ? (
                // Nếu là ảnh
                <img
                  src={item.url}
                  alt={`Media ${index}`}
                  className={styles['home-page__post-image']}
                  onDoubleClick={onDoubleLike} // Like khi double click
                />
              ) : (
                // Nếu là video
                <div
                  className={styles['home-page__video-container']}
                  onClick={handleVideoClick} // Play/pause khi click
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    onDoubleLike(); // Like khi double click video
                  }}
                >
                  <video
                    ref={(el) => (videoRefs.current[index] = el)} // Gán ref của video vào mảng videoRefs.current tại vị trí index
                    src={item.url} // Đường dẫn video lấy từ item.url
                    className={styles['home-page__post-video']}
                    muted={muted} // Thiết lập video phát ở chế độ tắt tiếng
                    autoPlay 
                  />
                  {/* Nút bật/tắt tiếng */}
                  <button
                    className={styles['mute-button']}
                    onClick={(e) => {
                      e.stopPropagation(); // Ngăn lan ra click video
                      toggleMute(); // Bật/tắt tiếng
                    }}
                  >
                    {muted ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Nút điều hướng phải (chỉ hiện nếu không ở item cuối) */}
      {media.length > 1 && currentIndex < media.length - 1 && (
        <button
          className={`${styles['arrow']} ${styles['right']}`}
          onClick={goToNext}
        >
          <FiChevronRight size={20} />
        </button>
      )}

      {/* Hiển thị các chấm nhỏ để thể hiện vị trí hiện tại */}
      {media.length > 1 && (
        <div className={styles['pagination-dots']}>
          {media.map((_, index) => (
            <span
              key={index}
              className={
                index === currentIndex
                  ? styles['dotActive']
                  : styles['dot']
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

// Kiểm tra kiểu dữ liệu props
PostContent.propTypes = {
  media: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.oneOf(['image', 'video']).isRequired,
      url: PropTypes.string.isRequired,
    })
  ).isRequired,
  onDoubleLike: PropTypes.func.isRequired,
};

export default PostContent;
