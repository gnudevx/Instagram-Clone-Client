import React, { useState, useRef } from 'react';
import styles from './PostCommentModal.module.css';
import ShareModal from '../ShareModal/ShareModal';
import PostCommentFooter from './PostCommentFooter/PostCommentFooter';
import {
  FiHeart,
  FiMoreHorizontal,
  FiX,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import PropTypes from "prop-types";
import { usePostCommentModalViewModel } from '@/viewmodels/HomePageViewModel/PostCommentViewModel/PostCommentModalViewModel';
import OptionModal from '../OptionModal/OptionModal';
import SvgIconEmoji from "@/views/components/IconEmoji/SvgIconEmoji";

/**
 * Component hiển thị modal xem bài post kèm phần bình luận
 * @param {Object} post - Dữ liệu bài post
 * @param {Function} onClose - Hàm đóng modal
 * @param {Boolean} isHeartClicked - Trạng thái đã like post
 * @param {Function} setIsHeartClicked - Hàm thay đổi trạng thái like post
 */
const PostCommentModal = ({ post, onClose, isHeartClicked, setIsHeartClicked }) => {
  // State hiển thị modal tùy chọn
  const [showOptions, setShowOptions] = useState(false);
  // State xác định comment nào đang mở option
  const [commentOptionIndex, setCommentOptionIndex] = useState(null);
  // State điều khiển mở modal chia sẻ
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  // State lưu trạng thái đã bookmark bài viết
  const [isBookmarked, setIsBookmarked] = useState(false);
  // Ref trỏ vào input comment để focus khi trả lời
  const commentInputRef = useRef(null);

  // Lấy các state và hàm xử lý từ ViewModel (MVVM)
  const {
    comment,               // Nội dung comment người dùng đang gõ
    likedComments,         // Danh sách index comment đã like
    currentMediaIndex,     // Media hiện tại đang hiển thị (khi có nhiều ảnh/video)
    fade,                  // Trạng thái hiệu ứng fade giữa media
    handleCommentChange,   // Hàm xử lý thay đổi nội dung comment
    handlePostComment,     // Hàm xử lý đăng comment
    handleHeartClick,      // Hàm xử lý like/unlike comment
    handleKeyDown,         // Hàm xử lý khi bấm Enter trong input comment
    handleMediaChange,     // Hàm chuyển media (next/prev)
  } = usePostCommentModalViewModel(post.media?.length);

  // Nếu không có dữ liệu post => không render
  if (!post) return null;

  return (
    <>
      {/* Nút đóng modal (góc trên bên phải) */}
      <div className={styles.topRightClose}>
        <FiX className={styles.closeIcon} onClick={onClose} />
      </div>

      {/* Overlay nền tối */}
      <div
        className={styles.overlay}
        onClick={(e) => {
          // Nếu click vào vùng overlay thì đóng modal
          if (e.target.classList.contains(styles.overlay)) {
            onClose();
          }
        }}
      >
        {/* Khối nội dung chính của modal */}
        <div
          className={styles.modal}
          onClick={(e) => e.stopPropagation()} // Ngăn việc click vào trong nội dung cũng đóng modal
        >
          {/* Phần hiển thị ảnh/video */}
          <div className={styles.imageSection}>
            <div className={`${styles.mediaWrapper} ${fade ? styles.fadeOut : styles.fadeIn}`}>
              {post.media?.[currentMediaIndex]?.type === 'image' ? (
                <img src={post.media[currentMediaIndex].url} alt="post" />
              ) : (
                <div className={styles.videoWrapper}>
                  <video controls>
                    <source src={post.media[currentMediaIndex].url} type="video/mp4" />
                  </video>
                </div>
              )}
              {/* Nút điều hướng ảnh/video nếu có nhiều hơn 1 */}
              {post.media.length > 1 && (
                <>
                  {currentMediaIndex > 0 && (
                    <button
                      className={`${styles.arrow} ${styles.left}`}
                      onClick={() => handleMediaChange('prev')}
                    >
                      <FiChevronLeft />
                    </button>
                  )}
                  {currentMediaIndex < post.media.length - 1 && (
                    <button
                      className={`${styles.arrow} ${styles.right}`}
                      onClick={() => handleMediaChange('next')}
                    >
                      <FiChevronRight />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Phần comment bên phải */}
          <div className={styles.commentSection}>
            {/* Header chứa avatar + tên user + nút more */}
            <div className={styles.header}>
              <div className={styles.userInfo}>
                <img src={post.avatar} alt={post.username} className={styles.userAvatar} />
                <span className={styles.username}>{post.username}</span>
              </div>
              <FiMoreHorizontal
                className={styles.moreIcon}
                onClick={() => setShowOptions(true)}
              />
            </div>

            {/* Danh sách comment */}
            <div className={styles.comments}>
              {/* Comment chính của chủ bài viết */}
              <div className={styles.commentItem}>
                <div className={styles.commentTopRow}>
                  <img src={post.avatar} alt={post.username} className={styles.commentAvatar} />
                  <div className={styles.commentContent}>
                    <p className={styles.commentText}>
                      <strong>{post.author}</strong> {post.caption}
                    </p>
                    <div className={styles.metaRow}>
                      <span>{post.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Render các comment con */}
              {post.comments?.map((cmt, i) => (
                <div key={i} className={styles.commentItem}>
                  <div className={styles.commentTopRow}>
                    <img src={cmt.avatar} alt={cmt.user} className={styles.commentAvatar} />
                    <div className={styles.commentContent}>
                      <p className={styles.commentText}>
                        <strong>{cmt.user}</strong> {cmt.text}
                      </p>
                      <div className={styles.metaRow}>
                        <span>{cmt.time}</span>
                        {typeof cmt.liked === 'number' && (
                          <span className={styles.likesText}>{cmt.liked} lượt thích</span>
                        )}
                        {/* Nút trả lời comment */}
                        <span
                          className={styles.replyText}
                          onClick={() => {
                            const mention = `@${cmt.user} `;
                            handleCommentChange({ target: { value: mention } });
                            setTimeout(() => {
                              commentInputRef.current?.focus();
                              commentInputRef.current?.setSelectionRange(mention.length, mention.length);
                            }, 0);
                          }}
                        >
                          Trả lời
                        </span>
                        {/* Nút mở OptionModal cho từng comment */}
                        <FiMoreHorizontal
                          className={styles.metaMoreIcon}
                          onClick={() => setCommentOptionIndex(i)}
                        />
                      </div>
                    </div>
                    {/* Nút like comment */}
                    <FiHeart
                      className={`${styles.heartIcon} ${likedComments.includes(i) ? styles.liked : ''}`}
                      onClick={() => handleHeartClick(i)}
                    />
                  </div>

                  {/* Hiển thị OptionModal nếu đúng comment được chọn */}
                  {commentOptionIndex === i && (
                    <OptionModal
                      isOpen={true}
                      onClose={() => setCommentOptionIndex(null)}
                      context="comment"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Footer chứa icon like, share, bookmark */}
            <PostCommentFooter
              post={post}
              isHeartClicked={isHeartClicked}
              setIsHeartClicked={setIsHeartClicked}
              isBookmarked={isBookmarked}
              setIsBookmarked={setIsBookmarked}
              commentInputRef={commentInputRef}
              setIsShareModalOpen={setIsShareModalOpen}
            />

            {/* Ô nhập comment */}
            <div className={styles.inputSection}>
              {/* Icon chọn emoji */}
              <SvgIconEmoji
                onEmojiSelect={(emoji) =>
                  handleCommentChange({ target: { value: comment + emoji } })
                }
              />
              <input
                ref={commentInputRef}
                type="text"
                placeholder="Thêm bình luận..."
                value={comment}
                onChange={handleCommentChange}
                onKeyDown={handleKeyDown}
              />
              <button
                style={{
                  color: comment ? '#007bff' : '#add8e6',
                  cursor: comment ? 'pointer' : 'default',
                }}
                onClick={handlePostComment}
                disabled={!comment}
              >
                Đăng
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal chia sẻ */}
      {isShareModalOpen && (
        <ShareModal isOpen={true} onClose={() => setIsShareModalOpen(false)} />
      )}

      {/* Modal tùy chọn */}
      {showOptions && (
        <OptionModal isOpen={true} onClose={() => setShowOptions(false)} />
      )}
    </>
  );
};

PostCommentModal.propTypes = {
  post: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  isHeartClicked: PropTypes.bool.isRequired,
  setIsHeartClicked: PropTypes.func.isRequired,
};

export default PostCommentModal;
