// Khai báo các thành phần cần thiết
import React from 'react';
import PropTypes from 'prop-types';
import PostHeader from '@/views/components/Post/PostHeader/PostHeader';
import PostContent from '@/views/components/Post/PostContent/PostContent';
import PostFooter from '@/views/components/Post/PostFooter/PostFooter';
import styles from './PostLayout.module.css';
// Khai báo PostLayout gồm các thành phần PostHeader, PostContent và PostFooter
// PostLayout sẽ nhận các props như:
// post(bài viết)
// onViewAllComments(hiển thị tất cả bình luận)
// isHeartClicked (Kiểm tra xem nút thích đã được nhấn hay chưa)
// setIsHeartClicked (Hàm để cập nhật trạng thái nút thích)
const PostLayout = ({ post, onViewAllComments, isHeartClicked, setIsHeartClicked}) => {
  // Trả về giao diện của PostLayout
  return (
    <div className={styles['home-page__post']}>
      {/* Hiển thị tiêu đề của bài viết */}
      <PostHeader
        avatar={post.avatar}
        username={post.username}
        time={post.time}
      />
      {/* Hiển thị nội dung của bài viết */}
      <PostContent media={post.media} onDoubleLike={() => setIsHeartClicked(true)} />
      {/* Hiển thị footer của bài viết */}
      <PostFooter
        likes={post.likes}
        author={post.author}
        caption={post.caption}
        commentsCount={post.commentsCount}
        comments={post.comments}
        authorUrl={`/profile/${post.author}`}
        onViewAllComments={() => onViewAllComments(post)}
        isHeartClicked={isHeartClicked}
        setIsHeartClicked={setIsHeartClicked}
      />
    </div>
  );
};

PostLayout.propTypes = {
  post: PropTypes.shape({
    avatar: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    time: PropTypes.string.isRequired,
    image: PropTypes.string,
    likes: PropTypes.number.isRequired,
    caption: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    commentsCount: PropTypes.number.isRequired,
    comments: PropTypes.array.isRequired,
    media: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.oneOf(['image', 'video']).isRequired,
        url: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  onViewAllComments: PropTypes.func.isRequired,
  isHeartClicked: PropTypes.bool.isRequired,
  setIsHeartClicked: PropTypes.func.isRequired,
};


export default PostLayout;