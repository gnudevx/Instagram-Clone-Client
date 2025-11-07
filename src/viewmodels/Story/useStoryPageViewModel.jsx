import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { storyList } from "@viewmodel/data/dataStory";

// Thời gian hiển thị cho mỗi ảnh (ms)
const IMAGE_DURATION = 5000;

export const useStoryPageViewModel = () => {
  const navigate = useNavigate();
  const { uid, sid } = useParams();

  // Ép kiểu sang số nguyên
  const parsedUid = parseInt(uid, 10);
  const parsedSid = parseInt(sid, 10);

  // Chuyển dữ liệu storyList thành dạng card cho UI
  const userCards = storyList.map((u) => ({
    uid: u.uid,
    user: u,
    media: u.media,
  }));

  // Xác định user và media hiện tại
  const currentUserIndex = userCards.findIndex((u) => u.uid === parsedUid);
  const currentUser = userCards[currentUserIndex];
  const currentMediaIndex =
    currentUser?.media.findIndex((m) => m.sid === parsedSid) ?? 0;
  const currentMedia = currentUser?.media[currentMediaIndex];

  // State quản lý trạng thái
  const [direction, setDirection] = useState("next"); // hướng animation (next/prev)
  const [progress, setProgress] = useState(0); // % tiến trình story
  const [isPaused, setIsPaused] = useState(false); // tạm dừng
  const [isMuted, setIsMuted] = useState(true); // tắt tiếng video
  const [isModalOpen, setIsModalOpen] = useState(false); // mở modal
  const [userChangeDirection, setUserChangeDirection] = useState(null); // animation khi đổi user
  const [animationKey, setAnimationKey] = useState(0); // force re-render animation

  // Ref lưu trữ dữ liệu không làm re-render
  const videoRef = useRef(null);
  const intervalRef = useRef();
  const startTimeRef = useRef(); // thời gian bắt đầu chạy story
  const pauseAccumulatedRef = useRef(0); // tổng thời gian bị pause
  const pausedAtRef = useRef(null); // thời điểm pause
  const activeStoryRef = useRef(null); // ref tới story đang active (để scroll)
  const prevUserIndexRef = useRef(currentUserIndex); // lưu user trước đó

  // ====== Xử lý animation khi đổi user ======
  useEffect(() => {
    const prevUserIndex = prevUserIndexRef.current;

    if (prevUserIndex !== currentUserIndex) {
      // Xác định hướng chuyển user
      if (currentUserIndex > prevUserIndex) {
        setUserChangeDirection("nextUser");
      } else {
        setUserChangeDirection("prevUser");
      }

      setAnimationKey((prev) => prev + 1);

      // Sau 600ms thì reset animation state
      const timer = setTimeout(() => {
        setUserChangeDirection(null);
      }, 600);

      prevUserIndexRef.current = currentUserIndex;

      return () => clearTimeout(timer);
    }
  }, [currentUserIndex]);

  // Điều hướng tới media của user khác
  const goToUserMedia = (userIndex, mediaIndex) => {
    if (userIndex >= 0 && userIndex < userCards.length) {
      const targetUser = userCards[userIndex];
      if (mediaIndex >= 0 && mediaIndex < targetUser.media.length) {
        // Điều hướng story trong cùng user
        navigate(`/story/${targetUser.uid}/${targetUser.media[mediaIndex].sid}`);
      } else if (mediaIndex >= targetUser.media.length) {
        // Sang user tiếp theo
        goToUserMedia(userIndex + 1, 0);
      } else if (mediaIndex < 0) {
        // Quay về media cuối của user trước
        const prevUser = userCards[userIndex - 1];
        if (prevUser) {
          goToUserMedia(userIndex - 1, prevUser.media.length - 1);
        }
      }
    } else {
      // Nếu vượt giới hạn danh sách thì quay về home
      navigate("/home");
    }
  };

  // Chuyển sang media tiếp theo
  const handleNextMedia = () => {
    setDirection("next");
    goToUserMedia(currentUserIndex, currentMediaIndex + 1);
  };

  // Quay lại media trước
  const handlePrevMedia = () => {
    setDirection("prev");
    goToUserMedia(currentUserIndex, currentMediaIndex - 1);
  };

  // Cập nhật tiến trình story
  const updateProgress = () => {
    if (!currentMedia) return;

    if (currentMedia.type === "video") {
      if (isPaused) return;
      const video = videoRef.current;
      if (video && video.duration > 0) {
        const percentage = (video.currentTime / video.duration) * 100;
        setProgress(Math.min(percentage, 100));
        if (percentage >= 100) handleNextMedia();
      }
    } else {
      // Story là ảnh
      if (isPaused) return;
      const now = Date.now();
      const elapsed = now - startTimeRef.current - pauseAccumulatedRef.current;
      const percentage = Math.min((elapsed / IMAGE_DURATION) * 100, 100);
      setProgress(percentage);
      if (percentage >= 100) handleNextMedia();
    }
  };

  // ====== Xử lý pause/resume ======
  useEffect(() => {
    if (!currentMedia) return;

    if (currentMedia.type === "image") {
      if (isPaused) {
        pausedAtRef.current = Date.now();
        if (intervalRef.current) clearInterval(intervalRef.current);
      } else {
        if (pausedAtRef.current) {
          pauseAccumulatedRef.current += Date.now() - pausedAtRef.current;
          pausedAtRef.current = null;
        }
        intervalRef.current = setInterval(updateProgress, 50);
      }
    } else if (currentMedia.type === "video") {
      const video = videoRef.current;
      if (video) {
        if (isPaused) video.pause();
        else video.play().catch(console.error);
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, currentMedia?.type]);

  // ====== Reset khi đổi story/media ======
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    setProgress(0);
    setIsPaused(false);
    pauseAccumulatedRef.current = 0;
    pausedAtRef.current = null;

    if (currentMedia) {
      if (currentMedia.type === "video") {
        const video = videoRef.current;
        if (video) {
          video.currentTime = 0;
          video.muted = isMuted;
          video.play().catch(console.error);
        }
      } else {
        startTimeRef.current = Date.now();
      }
    }

    intervalRef.current = setInterval(updateProgress, 50);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [parsedSid, parsedUid, currentMedia?.type]);

  // ====== Mute video ======
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = isMuted;
    }
  }, [isMuted]);

  // ====== Scroll story đang active vào giữa ======
  useEffect(() => {
    if (activeStoryRef.current) {
      activeStoryRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }
  }, [parsedUid, parsedSid]);

  // Lấy class animation dựa vào trạng thái
  const getAnimationClasses = (styles) => {
    let classes = styles.storyBox;
    if (userChangeDirection === "nextUser") {
      classes += ` ${styles.slideNextUser}`;
    } else if (userChangeDirection === "prevUser") {
      classes += ` ${styles.slidePrevUser}`;
    } else if (userChangeDirection === null) {
      if (direction === "next") {
        classes += ` ${styles.slideNext}`;
      } else {
        classes += ` ${styles.slidePrev}`;
      }
    }
    return classes;
  };

  return {
    // Data
    parsedUid,
    parsedSid,
    userCards,
    currentUserIndex,
    currentUser,
    currentMediaIndex,
    currentMedia,
    progress,
    isPaused,
    isMuted,
    isModalOpen,
    animationKey,

    // Refs
    videoRef,
    activeStoryRef,

    // Actions
    setIsPaused,
    setIsMuted,
    setIsModalOpen,
    goToUserMedia,
    handleNextMedia,
    handlePrevMedia,
    getAnimationClasses,
  };
};
