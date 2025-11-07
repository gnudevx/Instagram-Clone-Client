import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './ReelCard.module.css';

// Icon React
import { IoVolumeMute, IoVolumeHigh } from 'react-icons/io5';
import { FiSend, FiHeart, FiMessageCircle, FiBookmark, FiMusic, FiMoreHorizontal } from 'react-icons/fi';

// Các modal sử dụng trong ReelCard
import ShareModal from '../ShareModal/ShareModal';
import ReelCommentModal from '../ReelCommentModal/ReelCommentModal';
import OptionModal from '../OptionModal/OptionModal';

// ViewModel quản lý logic của ReelCard (theo mô hình MVVM)
import { useReelCardViewModel } from '../../../viewmodels/Reels/ReelCardViewModel';

export default function ReelCard({ reel }) {
  // Lấy dữ liệu và hàm xử lý từ ViewModel
  const {
    cardRef,             // Ref tới thẻ chứa toàn bộ Reel để kiểm soát animation hiển thị
    videoRef,            // Ref tới thẻ video để điều khiển play/pause hoặc âm lượng
    isVisible,           // Xác định Reel có đang trong vùng nhìn thấy của người dùng hay không (animation)
    liked,               // Trạng thái đã like hay chưa
    likeCount,           // Số lượng lượt like
    bookmarked,          // Trạng thái đã lưu (bookmark) hay chưa
    bookmarkCount,       // Số lượt bookmark
    isFollowing,         // Trạng thái đã follow người đăng hay chưa
    isMuted,             // Trạng thái tắt tiếng của video
    isShareModalOpen,    // Trạng thái mở/tắt modal chia sẻ
    setIsShareModalOpen, // Hàm mở/tắt modal chia sẻ
    handleLikeClick,     // Hàm xử lý khi bấm like
    handleBookmarkClick, // Hàm xử lý khi bấm bookmark
    handleFollowClick,   // Hàm xử lý khi bấm follow
    handleVolumeToggle,  // Hàm xử lý khi bấm bật/tắt âm thanh
  } = useReelCardViewModel(reel);

  // State mở/tắt modal comment
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);

  // State mở/tắt modal tùy chọn
  const [isOptionModalOpen, setIsOptionModalOpen] = useState(false);

  return (
    <>
      <div className={styles.reelCardWrapper}>
        {/* Reel Video */}
        <div
          ref={cardRef}
          className={`${styles.reelCard} ${styles.fadeInUp} ${isVisible ? styles.active : ''}`} 
          // Áp dụng animation fadeInUp khi reel xuất hiện trong viewport
        >
          {/* Video Reel */}
          <video
            ref={videoRef}
            className={styles.reelVideo}
            src={reel.video}
            autoPlay
            muted={isMuted}
            loop
          />

          {/* Lớp phủ chứa thông tin và nút điều khiển */}
          <div className={styles.reelOverlay}>

            {/* Header Reel: Avatar, tên user, nút follow và caption */}
            <div className={styles.reelHeader}>
              <div className={styles.userRow}>
                <img src={reel.avatar} alt="avatar" className={styles.avatar} />
                <div className={styles.usernameFollowWrapper}>
                  <span className={styles.username}>@{reel.username}</span>
                  <span className={styles.dot}>·</span>
                  <button
                    className={`${styles.followButton} ${isFollowing ? styles.following : ''}`}
                    onClick={handleFollowClick}
                  >
                    {isFollowing ? 'Đang theo dõi' : 'Theo dõi'}
                  </button>
                </div>
              </div>
              <p className={styles.caption}>{reel.caption}</p>
            </div>

            {/* Thông tin nhạc */}
            <div className={styles.musicInfo}>
              <FiMusic className={styles.icon} />
              <span>{reel.music}</span>
            </div>

            {/* Nút bật/tắt âm thanh */}
            <div className={styles.volumeButton} onClick={handleVolumeToggle}>
              {isMuted ? (
                <IoVolumeMute className={styles.icon} />
              ) : (
                <IoVolumeHigh className={styles.icon} />
              )}
            </div>
          </div>
        </div>

        {/* Panel icon bên phải video */}
        <div className={styles.reelIcons}>
          {/* Nút Like */}
          <div className={styles.iconGroup} onClick={handleLikeClick}>
            <FiHeart className={`${styles.icon} ${liked ? styles.liked : ''}`} />
            <span>{likeCount}</span>
          </div>

          {/* Nút mở modal Comment */}
          <div className={styles.iconGroup} onClick={() => setIsCommentModalOpen(true)}>
            <FiMessageCircle className={styles.icon} />
            <span>{reel.comments}</span>
          </div>

          {/* Nút mở modal Share */}
          <div className={styles.iconGroup} onClick={() => setIsShareModalOpen(true)}>
            <FiSend className={styles.icon} />
            <span>{reel.shares}</span>
          </div>

          {/* Nút Bookmark */}
          <div className={styles.iconGroup} onClick={handleBookmarkClick}>
            <FiBookmark className={`${styles.icon} ${bookmarked ? styles.bookmarked : ''}`} />
            <span>{bookmarkCount}</span>
          </div>

          {/* Nút mở modal Option */}
          <div className={styles.iconGroup} onClick={() => setIsOptionModalOpen(true)}>
            <FiMoreHorizontal className={styles.icon} />
          </div>
        </div>
      </div>

      {/* Modal tùy chọn */}
      <OptionModal
        isOpen={isOptionModalOpen}
        onClose={() => setIsOptionModalOpen(false)}
        context="reel"
      />

      {/* Modal chia sẻ */}
      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
      />

      {/* Modal comment */}
      <ReelCommentModal
        isOpen={isCommentModalOpen}
        onClose={() => setIsCommentModalOpen(false)}
        reel={reel}
      />
    </>
  );
}

// Xác định kiểu dữ liệu props
ReelCard.propTypes = {
  reel: PropTypes.shape({
    video: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    caption: PropTypes.string.isRequired,
    music: PropTypes.string.isRequired,
    likes: PropTypes.number.isRequired,
    comments: PropTypes.number.isRequired,
    shares: PropTypes.number.isRequired,
    bookmarks: PropTypes.number.isRequired,
  }).isRequired,
};
