import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  FiPause,
  FiPlay,
  FiVolume2,
  FiVolumeX,
  FiMoreHorizontal,
  FiMusic
} from "react-icons/fi";
import styles from "./StoryHeader.module.css";
import { useStoryHeaderViewModel } from "@viewmodel/Story/useStoryHeaderViewModel";

const StoryHeader = ({
  user,
  media,
  videoRef,
  isPaused,
  isMuted,
  setIsPaused,
  setIsMuted,
  onOptionsOpen,
}) => {
  const { togglePause, toggleMute } = useStoryHeaderViewModel({
    media,
    videoRef,
    isPaused,
    setIsPaused,
    isMuted,
    setIsMuted,
  });

  const textRef = useRef(null);
  const containerRef = useRef(null);
  const [isMarquee, setIsMarquee] = useState(false);

  useEffect(() => {
    if (textRef.current && containerRef.current) {
      const textWidth = textRef.current.scrollWidth;
      const containerWidth = containerRef.current.clientWidth;
      setIsMarquee(textWidth > containerWidth);
    }
  }, [media?.music?.title, media?.music?.artist]);

  return (
    <div className={styles.storyHeaderContent}>
      <div className={styles.headerLeft}>
        <img src={user.avatar} alt="avatar" className={styles.avatar} />
        <div className={styles.userInfo}>
          <p className={styles.username}>{user.username}</p>
          {media.music && (
            <div className={styles.musicInfo} ref={containerRef}>
              <FiMusic size={14} style={{ marginRight: 4 }} />
              <span
                ref={textRef}
                className={`${styles.musicText} ${isMarquee ? styles.marquee : ""}`}
              >
                {media.music.title} • {media.music.artist}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className={styles.headerRight}>
        <button onClick={togglePause} className={styles.iconBtn}>
          {isPaused ? <FiPlay /> : <FiPause />}
        </button>
        <button onClick={toggleMute} className={styles.iconBtn}>
          {isMuted ? <FiVolumeX /> : <FiVolume2 />}
        </button>
        <button onClick={onOptionsOpen} className={styles.iconBtn}>
          <FiMoreHorizontal />
        </button>
      </div>
    </div>
  );
};

StoryHeader.propTypes = {
  user: PropTypes.object.isRequired,
  media: PropTypes.object.isRequired,
  videoRef: PropTypes.object.isRequired,
  isPaused: PropTypes.bool.isRequired,
  isMuted: PropTypes.bool.isRequired,
  setIsPaused: PropTypes.func.isRequired,
  setIsMuted: PropTypes.func.isRequired,
  onOptionsOpen: PropTypes.func.isRequired,
};

export default StoryHeader;
