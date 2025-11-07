// StoryContent: Component hiển thị phần NỘI DUNG (media) của Story
// - Thuần UI, không chứa logic điều hướng/progress (theo MVVM: View = hiển thị)
// - Nhận "media" để biết hiển thị ảnh hay video, cùng các props điều khiển playback (qua ref & callback)

import React from "react";
import PropTypes from "prop-types";
import styles from "./StoryContent.module.css";

const StoryContent = ({ media, videoRef, isMuted, onVideoEnd }) => {
  // Tạo className động cho phần media:
  // - Luôn có styles.storyMedia (base)
  // - Thêm styles.imageMedia nếu là ảnh, hoặc styles.videoMedia nếu là video
  // => Giúp CSS module áp dụng style phù hợp cho từng loại nội dung
  const mediaClass =
    media.type === "image"
      ? `${styles.storyMedia} ${styles.imageMedia}`
      : `${styles.storyMedia} ${styles.videoMedia}`;

  return (
    <>
      {media.type === "image" ? (
        // Trường hợp 1: STORY LÀ ẢNH
        // - Dùng <img> hiển thị ảnh từ media.url
        // - alt đặt là "story" để hỗ trợ accessibility
        <img src={media.url} alt="story" className={mediaClass} />
      ) : (
        // Trường hợp 2: STORY LÀ VIDEO
        // - Dùng <video> để phát video
        // - ref={videoRef}: cho phép component cha (ViewModel/parent) điều khiển trực tiếp (play/pause/seek…)
        // - muted={isMuted}: bật/tắt tiếng theo state từ bên ngoài (đồng bộ với nút mute ở header)
        // - autoPlay: tự động phát khi component mount (trải nghiệm như Instagram stories)
        // - onEnded={onVideoEnd}: callback khi video phát hết (để chuyển sang media tiếp theo)
        // - className={mediaClass}: áp dụng style phù hợp cho video
        // *Gợi ý bổ sung (nếu cần):
        //   - playsInline: tránh auto full-screen trên iOS
        //   - preload="metadata": tối ưu băng thông khi cần
        <video
          ref={videoRef}
          src={media.url}
          muted={isMuted}
          autoPlay
          onEnded={onVideoEnd}
          className={mediaClass}
        />
      )}
    </>
  );
};

StoryContent.propTypes = {
  // media: đối tượng mô tả nội dung story hiện tại
  //   - type: 'image' | 'video'
  //   - url: đường dẫn tới file ảnh/video
  media: PropTypes.object.isRequired,

  // videoRef: React ref trỏ vào thẻ <video>, để parent có thể gọi .play(), .pause(), set currentTime...
  videoRef: PropTypes.object.isRequired,

  // isMuted: trạng thái tắt tiếng hiện tại của video (đồng bộ với UI ở header)
  isMuted: PropTypes.bool.isRequired,

  // onVideoEnd: hàm được gọi khi video phát xong (dùng để next story/media)
  onVideoEnd: PropTypes.func.isRequired,
};

export default StoryContent;
