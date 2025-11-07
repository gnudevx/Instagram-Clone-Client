import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import styles from './ReelCommentModal.module.css';
import { FiSmile, FiHeart } from 'react-icons/fi';

export default function ReelCommentModal({ isOpen, onClose, reel }) {
  // State lưu nội dung comment mới (mặc định rỗng)
  const [newComment, setNewComment] = useState('');

  // Ref trỏ vào ô input để có thể focus khi cần (ví dụ lúc bấm "Trả lời")
  const inputRef = useRef(null);

  // Dữ liệu comment mẫu (fake) - thường sẽ lấy từ API
  const fakeComments = [
    {
      username: 'nguyenvana',
      avatar: reel.avatar, // Dùng avatar của reel truyền vào
      text: 'Xem hoài không chán!',
      time: '2 ngày',
      liked: 62_157, // Số lượt thích
    },
    {
      username: 'linhcute',
      avatar: reel.avatar,
      text: 'Apa sih!!! Ko keren banget 📸',
      time: '4 ngày',
      liked: 3_678,
    },
    {
      username: 'minhpro',
      avatar: reel.avatar,
      text: 'Not BLACKPINK lovers but everyone is lovin it 🥹💗👏',
      time: '4 ngày',
      liked: 5_270,
    },
  ];

  // State lưu trạng thái like cho từng comment (true/false)
  // Khởi tạo mảng có độ dài = số comment và giá trị ban đầu = false
  const [likedComments, setLikedComments] = useState(Array(fakeComments.length).fill(false));

  // Toggle trạng thái like cho một comment cụ thể
  const handleLikeToggle = (index) => {
    const updated = [...likedComments];
    updated[index] = !updated[index]; // Đảo ngược trạng thái
    setLikedComments(updated);
  };

  // Xử lý khi người dùng nhấn phím trong ô comment
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && newComment.trim()) {
      // Khi nhấn Enter và nội dung không rỗng thì gửi comment
      console.log('Bình luận:', newComment);
      setNewComment(''); // Reset ô nhập
    }
  };

  // Khi nhấn "Trả lời", tự động chèn @username vào ô comment và focus input
  const handleReplyClick = (username) => {
    setNewComment(`@${username} `);
    inputRef.current?.focus();
  };

  // Nếu modal đang đóng thì không render gì cả
  if (!isOpen) return null;

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modalContent}>
        {/* Nút đóng modal */}
        <button className={styles.closeButton} onClick={onClose}>✕</button>

        {/* Tiêu đề modal */}
        <div className={styles.commentHeader}>Bình luận</div>

        {/* Danh sách comment */}
        <div className={styles.commentList}>
          {fakeComments.map((comment, index) => (
            <div key={index} className={styles.commentItem}>
              {/* Avatar người bình luận */}
              <img src={comment.avatar} alt="avatar" className={styles.commentAvatar} />

              {/* Nội dung comment */}
              <div className={styles.commentBody}>
                {/* Header: tên người dùng + thời gian */}
                <div className={styles.commentHeaderLine}>
                  <div className={styles.commentUsername}>@{comment.username}</div>
                  <div className={styles.commentTime}>{comment.time}</div>
                </div>

                {/* Nội dung text comment */}
                <div className={styles.commentText}>{comment.text}</div>

                {/* Meta: số lượt thích + nút trả lời */}
                <div className={styles.commentMeta}>
                  {comment.liked.toLocaleString()} lượt thích •{' '}
                  <span
                    className={styles.replyLink}
                    onClick={() => handleReplyClick(comment.username)}
                  >
                    Trả lời
                  </span>
                </div>
              </div>

              {/* Nút like */}
              <FiHeart
                className={`${styles.commentLikeIcon} ${likedComments[index] ? styles.liked : ''}`}
                onClick={() => handleLikeToggle(index)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Khu vực nhập comment */}
      <div className={styles.commentInputContainer}>
        <div className={styles.commentInputBox}>
          {/* Avatar của người đang xem */}
          <img src={reel.avatar} alt="avatar" className={styles.inputAvatar} />

          {/* Ô nhập comment */}
          <input
            ref={inputRef}
            type="text"
            placeholder="Bình luận..."
            className={styles.commentInput}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)} // Cập nhật state khi nhập
            onKeyDown={handleKeyPress} // Xử lý gửi khi nhấn Enter
          />

          {/* Icon emoji */}
          <FiSmile className={styles.emojiIcon} />
        </div>
      </div>
    </div>
  );
}

ReelCommentModal.propTypes = {
  isOpen: PropTypes.bool.isRequired, // Modal đang mở hay không
  onClose: PropTypes.func.isRequired, // Hàm đóng modal
  reel: PropTypes.shape({
    avatar: PropTypes.string.isRequired, // Avatar của reel hiện tại
  }).isRequired,
};
