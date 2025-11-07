import { useState, useRef, useEffect } from 'react';

export const useReelCardViewModel = (reel) => {
  const cardRef = useRef(null); //Tham chiếu Ref container để quản lý card
  const videoRef = useRef(null); //Tham chiếu Ref container để quản lý video
  //Các trạng thái
  const [isVisible, setIsVisible] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(reel.likes);
  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkCount, setBookmarkCount] = useState(reel.bookmarks);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  //Dùng để thiết lập IntersectionObserver theo dõi việc cardRef có xuất hiện trên màn hình hay không.
  //Dùng để xác định thời điểm card xuất hiện trên màn hình, khi đã nhìn  thấy 60% sẽ trigger các autoplay,..
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting), //[entry]: thông tin quan sát được, trong đó entry.isIntersecting là true nếu phần tử hiện trong khung nhìn.
      { threshold: 0.6 } //chỉ khi ít nhất 60% của phần tử cardRef nằm trong màn hình, thì mới gọi callback.
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleLikeClick = () => {
    setLiked(!liked);
    setLikeCount(prev => prev + (liked ? -1 : 1));
  };

  const handleBookmarkClick = () => {
    setBookmarked(!bookmarked);
    setBookmarkCount(prev => prev + (bookmarked ? -1 : 1));
  };

  const handleFollowClick = () => {
    setIsFollowing(!isFollowing);
  };

  const handleVolumeToggle = () => {
    setIsMuted(prev => {
      const newMuted = !prev;
      if (videoRef.current) videoRef.current.muted = newMuted;
      return newMuted;
    });
  };

  return {
    cardRef,
    videoRef,
    isVisible,
    liked,
    likeCount,
    bookmarked,
    bookmarkCount,
    isFollowing,
    isMuted,
    isShareModalOpen,
    setIsShareModalOpen,
    handleLikeClick,
    handleBookmarkClick,
    handleFollowClick,
    handleVolumeToggle,
  };
};
