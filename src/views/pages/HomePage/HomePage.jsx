import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Layout chính của trang Home có thanh bên trái
import LayoutWithLeftbar from '@/views/layouts/HomeLayout/HomeLayout';
// Thanh bên phải hiển thị gợi ý, thông tin
import RightBar from '@/views/components/Rightbar/Rightbar';
// Layout hiển thị 1 bài post
import PostLayout from '@/views/layouts/PostLayout/PostLayout';
// Modal hiển thị phần bình luận của bài post
import PostCommentModal from '@/views/components/Comments/PostCommentModal';
// Component hiển thị danh sách story (tương tự Instagram/Facebook story)
import StoryHighlights from '@/views/components/StoryHighlights/StoryHighlights';
// Modal hiển thị danh sách gợi ý kết bạn
import SuggestModal from '@/views/components/SuggestModal/SuggestModal';
// Widget hiển thị khung tin nhắn
import MessageWidget from '@/views/pages/MessageWidget/MessageWidget';
// Dữ liệu story mẫu từ ViewModel
import { storyList } from '@viewmodel/data/dataStory';
// CSS module cho trang HomePage
import styles from './HomePage.module.css';

const HomePage = () => {
  // State lưu bài post hiện đang được chọn (để mở modal comment)
  const [selectedPost, setSelectedPost] = useState(null);
  // State lưu trạng thái like của từng post (dạng object { index: true/false })
  const [likedPosts, setLikedPosts] = useState({});
  // Hook điều hướng sang trang khác
  const navigate = useNavigate();

  // Danh sách post mẫu (có thể sau này lấy từ API)
  const posts = [
    {
      username: 'Phan Lê Chí Khanh', // Tên người đăng
      avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg', // Ảnh đại diện
      time: '1 ngày', // Thời gian đăng
      media: [
        { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' } // Ảnh trong bài
      ],
      likes: 122, // Số lượt thích
      caption: `...`, // Nội dung bài viết
      author: 'mayanhcusaigon.90s', // ID / username tác giả
      commentsCount: 15, // Số lượng bình luận
      comments: [] // Danh sách bình luận
    },
    {
      username: 'Linh Le',
      avatar: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      time: '3 giờ',
      media: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60' }
      ],
      likes: 89,
      caption: 'Trời đẹp quá ☁️',
      author: 'linhle.journey',
      commentsCount: 8,
      comments: []
    }
  ];

  // Danh sách gợi ý (tạm thời rỗng)
  const suggestions = [];

  // Chuyển storyList thành format cho StoryHighlights
  const stories = storyList.map(user => ({
    uid: user.uid,
    username: user.username,
    avatar: user.avatar,
    imageUrl: user.avatar, // Ảnh story (ở đây dùng ảnh avatar)
    caption: user.username,
  }));

  // Hàm xử lý khi click vào story
  const handleStoryClick = (story) => {
    const user = storyList.find(u => u.uid === story.uid); // Tìm user theo id
    if (!user || user.media.length === 0) return; // Nếu không có media thì bỏ qua
    // Điều hướng sang trang story của user, story đầu tiên
    navigate(`/story/${user.uid}/${user.media[0].sid}`);
  };

  return (
    // Layout chính gồm sidebar trái
    <LayoutWithLeftbar>
      <div className={`${styles['home-page__home']} ${styles['home-page']}`}>
        
        {/* Phần feed ở giữa */}
        <div className={styles['home-page__feed']}>

          {/* Khu vực story */}
          <div className={styles['home-page__stories-wrapper']}>
            <StoryHighlights
              items={stories} // Danh sách story
              showNewButton={true} // Hiển thị nút tạo story mới
              newButtonFirst={true} // Nút tạo story nằm ở đầu
              uploadFromFile={true} // Cho phép upload từ file
              onStoryClick={handleStoryClick} // Khi click vào story
            />
          </div>

          {/* Danh sách bài post */}
          {posts.map((post, index) => (
            <PostLayout
              key={index}
              post={post} // Dữ liệu bài viết
              onViewAllComments={() => setSelectedPost(post)} // Mở modal comment
              isHeartClicked={likedPosts[index]} // Trạng thái like
              setIsHeartClicked={(val) =>
                setLikedPosts((prev) => ({ ...prev, [index]: val }))
              }
            />
          ))}

          {/* Gợi ý ở dưới cùng */}
          <div className={styles['home-page__suggestions-bottom']}>
            <SuggestModal suggestions={suggestions} />
          </div>
        </div>

        {/* Thanh bên phải */}
        <RightBar />

        {/* Modal comment khi click vào "xem tất cả bình luận" */}
        {selectedPost && (
          <PostCommentModal
            post={selectedPost}
            onClose={() => setSelectedPost(null)}
            isHeartClicked={likedPosts[posts.indexOf(selectedPost)]}
            setIsHeartClicked={(val) =>
              setLikedPosts((prev) => ({
                ...prev,
                [posts.indexOf(selectedPost)]: val
              }))
            }
          />
        )}

        {/* Widget tin nhắn ở góc */}
        <MessageWidget />
      </div>
    </LayoutWithLeftbar>
  );
};

export default HomePage;
