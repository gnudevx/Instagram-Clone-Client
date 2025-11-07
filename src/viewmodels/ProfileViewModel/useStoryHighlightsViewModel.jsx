import { useEffect, useRef, useState } from 'react';

// Hook ViewModel cho phần highlights story.
// Quản lý trạng thái cuộn ngang và hiển thị các nút điều hướng.
export const useStoryHighlightsViewModel = (items) => {
  const scrollContainerRef = useRef(null); // Tham chiếu đến container có thể cuộn
  const [showLeftScroll, setShowLeftScroll] = useState(false); // Trạng thái hiển thị nút cuộn trái
  const [showRightScroll, setShowRightScroll] = useState(false); // Trạng thái hiển thị nút cuộn phải
  const [isModalOpen, setIsModalOpen] = useState(false); // Trạng thái đóng/mở modal

  // Xử lý khi nhấp vào một story.
  const handleStoryClick = (item) => {
    console.log('Story clicked:', item.caption);
  };

  // Cuộn container sang trái hoặc phải.
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Kiểm tra và cập nhật trạng thái hiển thị nút cuộn.
  const checkScrollVisibility = () => {
    if (scrollContainerRef.current) {
      const { scrollWidth, clientWidth, scrollLeft } = scrollContainerRef.current;
      setShowLeftScroll(scrollLeft > 0);
      setShowRightScroll(scrollLeft + clientWidth < scrollWidth - 1);
    }
  };

  // Thiết lập event listener cho cuộn và thay đổi kích thước cửa sổ.
  useEffect(() => {
    const current = scrollContainerRef.current;
    if (current) {
      checkScrollVisibility();
      current.addEventListener('scroll', checkScrollVisibility);
      window.addEventListener('resize', checkScrollVisibility);
    }
    // Dọn dẹp event listener khi component unmount.
    return () => {
      if (current) {
        current.removeEventListener('scroll', checkScrollVisibility);
        window.removeEventListener('resize', checkScrollVisibility);
      }
    };
  }, [items]); // Chạy lại hiệu ứng khi `items` thay đổi

  // Trả về các giá trị và hàm cần thiết.
  return {
    handleStoryClick,
    scrollContainerRef,
    showLeftScroll,
    showRightScroll,
    scroll,
    isModalOpen,
    setIsModalOpen,
  };
};