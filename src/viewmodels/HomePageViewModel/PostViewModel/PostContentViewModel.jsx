import { useState, useRef, useEffect } from 'react';

// Custom hook xử lý logic cho việc hiển thị media (ảnh/video) trong PostContent
export const usePostContentViewModel = (media) => {
  // currentIndex: chỉ số của media hiện tại đang hiển thị
  const [currentIndex, setCurrentIndex] = useState(0);

  // muted: trạng thái tắt tiếng của video
  const [muted, setMuted] = useState(true);

  // videoRefs: mảng tham chiếu tới các thẻ video (để play/pause, mute, ...)
  const videoRefs = useRef([]);

  // Hàm chuyển đổi trạng thái mute của video hiện tại
  const toggleMute = () => {
    setMuted((prev) => !prev); // Cập nhật state muted

    // Truy cập video hiện tại và cập nhật thuộc tính muted của nó
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo) {
      currentVideo.muted = !muted;
    }
  };

  // Hàm xử lý khi người dùng click vào video (play hoặc pause)
  const handleVideoClick = () => {
    const currentVideo = videoRefs.current[currentIndex];
    if (!currentVideo) return;

    if (currentVideo.paused) {
      currentVideo.play(); // Phát video nếu đang tạm dừng
    } else {
      currentVideo.pause(); // Dừng video nếu đang phát
    }
  };

  // Chuyển sang media tiếp theo nếu chưa đến cuối
  const goToNext = () => {
    if (currentIndex < media.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Quay lại media trước đó nếu chưa ở đầu
  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Mỗi khi currentIndex hoặc muted thay đổi, tự động play video tương ứng và set muted
  useEffect(() => {
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo && currentVideo.tagName === 'VIDEO') {
      currentVideo.play().catch(() => {
        // Tránh lỗi khi auto-play bị chặn (ví dụ trình duyệt không cho phép)
      });
      currentVideo.muted = muted;
    }
  }, [currentIndex, muted]);

  // Trả về các giá trị và hàm cần thiết cho component sử dụng hook này
  return {
    currentIndex,      // index hiện tại
    muted,             // trạng thái âm thanh
    videoRefs,         // mảng tham chiếu video
    toggleMute,        // bật/tắt tiếng
    handleVideoClick,  // xử lý play/pause khi click video
    goToNext,          // chuyển sang video tiếp theo
    goToPrev,          // quay lại video trước đó
  };
};
