import { useState } from 'react';

export const usePostCommentModalViewModel = (mediaLength = 0) => {
  const [comment, setComment] = useState('');
  const [likedComments, setLikedComments] = useState([]);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [fade, setFade] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const handleCommentChange = (e) => {
  const value = e.target.value;
  setComment(value);
};

  const handlePostComment = () => {
  if (comment.trim()) {
    const fullComment = replyTo ? `@${replyTo} ${comment}` : comment;
    console.log("Nội dung bình luận:", fullComment);
    setComment('');
    setReplyTo(null);
  }
};


  const handleSmileIconClick = () => {
    console.log("Icon mặt cười đã được nhấn");
  };

  const handleHeartClick = (index) => {
    setLikedComments((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && comment.trim()) {
      handlePostComment();
    }
  };

  const handleMediaChange = (direction) => {
    if (mediaLength <= 1) return;
    setFade(true);
    setTimeout(() => {
      setCurrentMediaIndex((prevIndex) => {
        const nextIndex =
          direction === 'next'
            ? (prevIndex + 1) % mediaLength
            : (prevIndex - 1 + mediaLength) % mediaLength;
        return nextIndex;
      });
      setFade(false);
    }, 200);
  };

  return {
    comment,
    likedComments,
    currentMediaIndex,
    fade,
    handleCommentChange,
    handlePostComment,
    handleSmileIconClick,
    handleHeartClick,
    handleKeyDown,
    handleMediaChange,
  };
};
