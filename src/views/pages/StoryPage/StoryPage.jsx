import React, { useRef, useEffect, useState } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

import StoryCard from "@view/components/Story/StoryCard/StoryCard";
import StoryHeader from "@/views/components/Story/StoryHeader/StoryHeader";
import StoryContent from "@/views/components/Story/StoryContent/StoryContent";
import StoryFooter from "@view/components/Story/StoryFooter/StoryFooter";
import OptionModal from "@/views/components/OptionModal/OptionModal";

import { useStoryPageViewModel } from "@viewmodel/Story/useStoryPageViewModel";
import styles from "./StoryPage.module.css";

const StoryPage = () => {
  // ViewModel của toàn bộ StoryPage
  // Chứa toàn bộ logic điều khiển story, điều hướng, animation, trạng thái media, modal,...
  const vm = useStoryPageViewModel();
  const overlayVideoRef = useRef(null);
  const storyBoxRef = useRef(null);
  const [leaveScale, setLeaveScale] = useState(0.6);

  // Tính scale của layer rời đi để bằng kích thước StoryCard (140x200)
  useEffect(() => {
    if (vm.isUserTransitioning && storyBoxRef.current) {
      const rect = storyBoxRef.current.getBoundingClientRect();
      const targetWidth = 140;
      const targetHeight = 200;
      const scaleX = targetWidth / rect.width;
      const scaleY = targetHeight / rect.height;
      const scale = Math.min(scaleX, scaleY);
      setLeaveScale(scale);
    }
  }, [vm.isUserTransitioning]);

  // Nếu không tìm thấy user hiện tại => render thông báo
  if (!vm.currentUser) return <div>Story not found</div>;

  return (
    <div className={styles.pageBackground}>
      {/* Nút đóng story và quay lại trang trước */}
      <button onClick={() => vm.goToUserMedia(-1)} className={styles.outsideCloseBtn}>
        ✕
      </button>

      {/* Vùng chứa tất cả các story user */}
      <div className={styles.storyWrapper}>
        {vm.userCards.map((userCard, uIndex) => {
          // Kiểm tra user đang active (đang được xem story)
          const isActiveUser = uIndex === vm.currentUserIndex;

          return (
            <div
              key={userCard.uid}
              // Gán ref cho user active để xử lý scroll hoặc animation
              ref={isActiveUser ? vm.activeStoryRef : null}
              style={{ flexShrink: 0 }}
            >
              {isActiveUser ? (
                // Story đang active với overlay transition khi đổi user
                <div className={styles.storyStage}>
                  <div
                    className={`${styles.storyBox} ${
                      vm.isUserTransitioning
                        ? vm.leavingSnapshot?.direction === "nextUser"
                          ? styles.enterFromRight
                          : styles.enterFromLeft
                        : vm.getAnimationClasses(styles)
                    }`}
                    ref={storyBoxRef}
                  >
                    {/* Thanh progress bar của story */}
                    <div className={styles.progressBar}>
                      {vm.currentUser.media.map((_, i) => (
                        <div key={i} className={styles.progressSegment}>
                          <div
                            className={`${styles.fill} ${
                              i < vm.currentMediaIndex ? styles.filled : ""
                            }`}
                            style={
                              i === vm.currentMediaIndex
                                ? { width: `${vm.progress}%` }
                                : {}
                            }
                          />
                        </div>
                      ))}
                    </div>

                    {/* Header của story (avatar, tên user, nút mute, pause, options...) */}
                    <StoryHeader
                      user={vm.currentUser.user}
                      media={vm.currentMedia}
                      videoRef={vm.videoRef}
                      isPaused={vm.isPaused}
                      isMuted={vm.isMuted}
                      setIsPaused={vm.setIsPaused}
                      setIsMuted={vm.setIsMuted}
                      onOptionsOpen={() => vm.setIsModalOpen(true)}
                    />

                    {/* Nội dung media (ảnh hoặc video) */}
                    <StoryContent
                      media={vm.currentMedia}
                      videoRef={vm.videoRef}
                      isMuted={vm.isMuted}
                      onVideoEnd={vm.handleNextMedia}
                    />

                    {/* Footer của story */}
                    <StoryFooter uid={vm.parsedUid} sid={vm.parsedSid} />
                  </div>

                  {/* Overlay: story cũ trượt song song trong 2000ms */}
                  {vm.isUserTransitioning && vm.leavingSnapshot && (
                    <div
                      className={`${styles.storyOverlay} ${
                        vm.leavingSnapshot.direction === "nextUser"
                          ? styles.leaveToLeft
                          : styles.leaveToRight
                      }`}
                      style={{ "--leave-scale": leaveScale }}
                    >
                      {/* Ẩn review ô đích trong lúc chuyển động bằng overlay trống */}
                      <div className={styles.overlayBlock} />
                      <StoryContent
                        media={vm.leavingSnapshot.media}
                        videoRef={overlayVideoRef}
                        isMuted={vm.isMuted}
                        onVideoEnd={() => {}}
                      />
                    </div>
                  )}

                  {/* Nút điều hướng đặt bên ngoài khung story */}
                  {!(vm.currentUserIndex === 0 && vm.currentMediaIndex === 0) && (
                    <button className={styles.prevBtn} onClick={vm.handlePrevMedia}>
                      <IoChevronBack size={20} />
                    </button>
                  )}
                  {!(
                    vm.currentUserIndex === vm.userCards.length - 1 &&
                    vm.currentMediaIndex === vm.currentUser.media.length - 1
                  ) && (
                    <button className={styles.nextBtn} onClick={vm.handleNextMedia}>
                      <IoChevronForward size={20} />
                    </button>
                  )}
                </div>
              ) : (
                // StoryCard của các user không active (thumbnail story)
                <StoryCard
                  user={userCard.user}
                  media={userCard.media[0]}
                  isActive={false}
                  onClick={() => vm.goToUserMedia(uIndex, 0)} // Click vào sẽ chuyển sang user đó
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Modal tùy chọn (report, delete, share...) */}
      {vm.isModalOpen && (
        <OptionModal
          isOpen={vm.isModalOpen}
          onClose={() => vm.setIsModalOpen(false)}
          context="story"
        />
      )}
    </div>
  );
};

export default StoryPage;
