import { useCallback } from "react";

export const useStoryHeaderViewModel = ({
  media,
  videoRef,
  setIsPaused,
  setIsMuted,
}) => {
  /**
   * Hàm togglePause dùng để tạm dừng hoặc tiếp tục video/story
   * - Nếu là video: điều khiển trực tiếp video DOM element thông qua videoRef
   * - Nếu là ảnh hoặc loại media khác: chỉ toggle state isPaused (để dừng progress bar)
   */
  const togglePause = useCallback(() => {
    const video = videoRef?.current; // Trỏ tới phần tử video trong DOM

    if (media.type === "video" && video) {
      if (video.paused) {
        // Nếu video đang tạm dừng → phát lại
        video.play();
        setIsPaused(false);
      } else {
        // Nếu video đang phát → tạm dừng
        video.pause();
        setIsPaused(true);
      }
    } else {
      // Nếu là ảnh hoặc media khác → chỉ toggle trạng thái paused
      setIsPaused((prev) => !prev);
    }
  }, [media.type, videoRef, setIsPaused]);

  /**
   * Hàm toggleMute dùng để bật/tắt tiếng video
   * - Nếu videoRef tồn tại: chỉnh muted trực tiếp trên DOM element
   * - Nếu không có video (ví dụ media là ảnh): chỉ toggle state isMuted
   */
  const toggleMute = useCallback(() => {
    const video = videoRef?.current;

    if (video) {
      // Đảo trạng thái muted
      video.muted = !video.muted;
      setIsMuted(video.muted); // Cập nhật state
    } else {
      // Nếu không phải video → chỉ toggle state
      setIsMuted((prev) => !prev);
    }
  }, [videoRef, setIsMuted]);

  // Trả ra các hàm để View (StoryHeader) có thể sử dụng
  return {
    togglePause,
    toggleMute,
  };
};
