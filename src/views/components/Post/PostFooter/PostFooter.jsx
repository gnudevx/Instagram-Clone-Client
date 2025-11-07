// khai báo các thành phần cần thiết
import PropTypes from 'prop-types';
import styles from './PostFooter.module.css';
import React from 'react';
import { FiHeart, FiMessageCircle, FiSend, FiBookmark} from 'react-icons/fi';
import SvgIconEmoji from "@/views/components/IconEmoji/SvgIconEmoji";
import ShareModal from '@view/components/ShareModal/ShareModal';
// Khai báo PostFooter gồm các thành phần như:
const PostFooter = ({
  author, // Tên tác giả của bài viết
  caption, // Chú thích của bài viết
  likes, // Số lượt thích của bài viết
  commentsCount, // Số lượng bình luận của bài viết
  authorUrl, // Đường dẫn đến trang cá nhân của tác giả
  onViewAllComments,// Hàm để hiển thị tất cả bình luận
  comments = [],// Danh sách bình luận của bài viết
  isHeartClicked,// Kiểm tra xem nút thích đã được nhấn hay chưa
  setIsHeartClicked,// Hàm để cập nhật trạng thái nút thích
}) => {
  const [comment, setComment] = React.useState(''); // Trạng thái lưu trữ bình luận của người dùng khởi tạo giá trị comment là chuỗi rỗng
  const [isModalOpen, setIsModalOpen] = React.useState(false); // Trạng thái lưu trữ modal chia sẻ, khởi tạo là đóng
  const [isBookmarkClicked, setIsBookmarkClicked] = React.useState(false); // Trạng thái lưu trữ nút đánh dấu đã được nhấn hay chưa, khởi tạo là chưa nhấn
  const [isCaptionExpanded, setIsCaptionExpanded] = React.useState(false); // Trạng thái lưu trữ xem chú thích có được mở rộng hay không, khởi tạo là chưa mở rộng
  const [isCommentLiked, setIsCommentLiked] = React.useState(false); // Trạng thái lưu trữ xem bình luận có được thích hay không, khởi tạo là chưa thích

  const handleCommentChange = (e) => setComment(e.target.value); // Hàm để cập nhật giá trị bình luận khi người dùng nhập vào ô bình luận
  // Hàm xử lý khi người dùng gửi bình luận
  // Hàm này sẽ được gọi khi người dùng nhấn Enter hoặc nhấn nút gửi bình luận
  const handleCommentSubmit = () => {
    if (comment.trim()) {
      console.log('User comment:', comment);
      setComment('');
    }
  };  

  return (
    <div className={styles['home-page__post-footer']}>
      <div className={styles['home-page__icon-bar']}>
        <div className={styles['home-page__icon-group']}>
          <button
            className={styles['icon-button']}
            onClick={() => setIsHeartClicked(!isHeartClicked)} // Hàm để cập nhật trạng thái nút thích
            style={{ color: isHeartClicked ? 'red' : 'inherit' }} // Thay đổi màu sắc của nút thích nếu đã được nhấn
          >
            <FiHeart
              style={{
                color: isHeartClicked ? 'red' : 'inherit', // Thay đổi màu sắc của biểu tượng thích nếu đã được nhấn
                fill: isHeartClicked ? 'red' : 'none', 
              }}
            />
          </button>
          <button className={styles['icon-button']} onClick={onViewAllComments}> {/* Hàm để hiển thị tất cả bình luận */}
            <FiMessageCircle />
          </button>
          <button className={styles['icon-button']} onClick={() => setIsModalOpen(true)}> {/* Mở modal chia sẻ */}
            <FiSend />
          </button>
        </div>
        <button
          className={styles['icon-button']}
          onClick={() => setIsBookmarkClicked(!isBookmarkClicked)} // Hàm để cập nhật trạng thái nút đánh dấu
          style={{ color: isBookmarkClicked ? 'black' : 'inherit' }}
        >
          <FiBookmark />
        </button>
      </div>

      <p className={styles['home-page__likes']}>{likes} likes</p>
      <p className={`${styles['home-page__caption']} ${isCaptionExpanded ? styles['expanded'] : ''}`}> 
        <strong>
          <a href={authorUrl} className={styles['author-link']}>
            {author}
          </a>
        </strong>{' '}
        {caption}
        {/* Hiển thị "View All" nếu chú thích dài hơn 100 ký tự và chưa được mở rộng */}
        {caption.length > 100 && !isCaptionExpanded && (
          <span
            className={styles['home-page__view-all']}
            onClick={() => setIsCaptionExpanded(true)}
          >
            View All
          </span>
        )}
      </p>
      {/* Hiển thị bình luận mẫu nếu có bình luận */}
      {/* Nếu có bình luận, hiển thị bình luận đầu tiên */}
      {comments.length > 0 && (
        <div className={styles['home-page__sample-comment']}>
          <span>
            <strong>{comments[0].user}</strong> {comments[0].text}
          </span>
          <button
            className={styles['mini-heart-button']}
            onClick={() => setIsCommentLiked(!isCommentLiked)}
            aria-label="Like comment"
          >
            <FiHeart
              style={{
                color: isCommentLiked ? 'red' : 'inherit',
                fill: isCommentLiked ? 'red' : 'none',
              }}
            />
          </button>
        </div>
      )}

      <p className={styles['home-page__view-comments']} onClick={onViewAllComments}>
        View all {commentsCount} comments
      </p>
      {/* Hiển thị ô nhập bình luận */}
      <div className={styles['home-page__comment-box']}>
        <input
          type="text"
          placeholder="Add a comment..."
          className={styles['home-page__comment-input']}
          value={comment}
          onChange={handleCommentChange} ///Hàm để cập nhật giá trị bình luận khi người dùng nhập vào ô bình luận 
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleCommentSubmit(); // Hàm xử lý khi người dùng gửi bình luận, được gọi khi người dùng nhấn Enter
          }}
        />
        <button className={styles['icon-button']} onClick={() => console.log('Emoji clicked')}>
          <SvgIconEmoji onEmojiSelect={(emoji) => setComment(prev => prev + emoji)} />

        </button>
      </div>
      {/* Hiển thị modal chia sẻ nếu isModalOpen là true */}
      {/* Modal này sẽ hiển thị khi người dùng nhấn nút chia sẻ */}
      {isModalOpen && <ShareModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />} {}
    </div>
  );
};

PostFooter.propTypes = {
  author: PropTypes.string.isRequired,
  caption: PropTypes.string.isRequired,
  likes: PropTypes.number.isRequired,
  commentsCount: PropTypes.number.isRequired,
  authorUrl: PropTypes.string.isRequired,
  onViewAllComments: PropTypes.func.isRequired,
  comments: PropTypes.arrayOf(
    PropTypes.shape({
      user: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    })
  ),
  isHeartClicked: PropTypes.bool.isRequired,
  setIsHeartClicked: PropTypes.func.isRequired,
};

export default PostFooter;