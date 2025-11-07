import { useState } from 'react';

// Custom hook để quản lý trạng thái và logic cho phần chân bài viết (Post Footer)
export const usePostFooterViewModel = () => {
  // Trạng thái của nội dung bình luận người dùng nhập
  const [comment, setComment] = useState('');

  // Trạng thái hiển thị modal 
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Trạng thái icon trái tim (đã like hay chưa)
  const [isHeartClicked, setIsHeartClicked] = useState(false);

  // Trạng thái icon bookmark (đã lưu bài viết hay chưa)
  const [isBookmarkClicked, setIsBookmarkClicked] = useState(false);

  // Trạng thái xem thêm hoặc thu gọn caption
  const [isCaptionExpanded, setIsCaptionExpanded] = useState(false);

  // Trạng thái đã like bình luận trong modal hay chưa
  const [isCommentLiked, setIsCommentLiked] = useState(false);

  // Hàm xử lý khi người dùng nhập nội dung bình luận
  const handleCommentChange = (e) => setComment(e.target.value);

  // Hàm xử lý khi người dùng nhấn gửi bình luận
  const handleCommentSubmit = () => {
    if (comment.trim()) {
      console.log('User comment:', comment); // Xử lý gửi comment
      setComment(''); // Xóa nội dung sau khi gửi
    }
  };

  return {
    // Các state
    comment,
    isModalOpen,
    isHeartClicked,
    isBookmarkClicked,
    isCaptionExpanded,
    isCommentLiked,

    // Các hàm cập nhật state
    setIsModalOpen,
    setIsHeartClicked,
    setIsBookmarkClicked,
    setIsCaptionExpanded,
    setIsCommentLiked,

    // Các hàm xử lý logic
    handleCommentChange,
    handleCommentSubmit,
  };
};
