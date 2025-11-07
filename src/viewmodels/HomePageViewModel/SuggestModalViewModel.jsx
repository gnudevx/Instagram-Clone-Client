import { useRef, useState } from 'react';

// Hook quản lý logic hiển thị danh sách gợi ý (suggestions) trong modal
export const useSuggestModalViewModel = (
  suggestions,     // Mảng danh sách gợi ý (ví dụ: người dùng)
  visibleCount = 2, // Số lượng thẻ (card) hiển thị cùng lúc
  cardWidth = 172   // Chiều rộng của mỗi card (đơn vị: px)
) => {
  // Tham chiếu đến container chứa các thẻ gợi ý (dùng để scroll nếu cần)
  const containerRef = useRef(null);

  // scrollIndex: vị trí cuộn hiện tại (tính theo số card)
  const [scrollIndex, setScrollIndex] = useState(0);

  // Hàm cuộn sang trái
  const scrollLeft = () => {
    const newIndex = Math.max(scrollIndex - visibleCount, 0); // Không cho nhỏ hơn 0
    setScrollIndex(newIndex);
  };

  // Hàm cuộn sang phải
  const scrollRight = () => {
    const maxIndex = Math.max(0, suggestions.length - visibleCount); // Không vượt giới hạn
    const newIndex = Math.min(scrollIndex + visibleCount, maxIndex);
    setScrollIndex(newIndex);
  };

  // Xử lý khi người dùng nhấn Follow
  const handleFollow = (username) => {
    console.log(`Follow ${username}`);
    // Có thể thực hiện gọi API ở đây
  };

  // Xử lý khi người dùng nhấn nút đóng (ẩn suggestion)
  const handleClose = (username) => {
    console.log(`Close ${username}`);
    // Có thể cập nhật danh sách suggestion tại đây
  };

  // Xử lý khi người dùng click avatar
  const handleAvatarClick = (username) => {
    console.log(`Avatar ${username}`);
    // Ví dụ: điều hướng tới trang cá nhân của người dùng
  };

  return {
    containerRef,        // ref để gắn vào vùng scroll (nếu muốn dùng scroll bằng JS)
    scrollIndex,         // chỉ số scroll hiện tại
    visibleCount,        // số card hiển thị
    scrollLeft,          // hàm xử lý scroll trái
    scrollRight,         // hàm xử lý scroll phải
    handleFollow,        // xử lý follow
    handleClose,         // xử lý đóng
    handleAvatarClick,   // xử lý click avatar
    transformX: `translateX(-${scrollIndex * cardWidth}px)` // CSS transform để dịch slide
  };
};
