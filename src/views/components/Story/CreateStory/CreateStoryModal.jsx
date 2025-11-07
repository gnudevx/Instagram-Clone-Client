import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiX, FiDownload, FiEdit3, FiType, FiPlus, FiMusic } from "react-icons/fi";
import { BiSticker } from "react-icons/bi";
import styles from "./CreateStoryModal.module.css";
import MusicModal from "./MusicModal/MusicModal";

const CreateStory = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [media, setMedia] = useState(null);
  const [isMusicModalOpen, setIsMusicModalOpen] = useState(false);
  const [selectedMusic, setSelectedMusic] = useState(null);

  useEffect(() => {
    if (location.state?.files?.length > 0) {
      const file = location.state.files[0];
      setMedia({
        url: URL.createObjectURL(file),
        type: file.type.startsWith("video") ? "video" : "image",
      });
    }
  }, [location.state]);

  const handleClose = () => {
    navigate("/home");
  };

  return (
    <div className={styles.createStory}>
      <div className={styles.storyFrame}>
        {/* Header */}
        <div className={styles.header}>
          <button onClick={handleClose} className={styles.iconBtn}>
            <FiX size={26} />
          </button>
          <div className={styles.rightIcons}>
            <FiDownload size={22} />
            <BiSticker size={22} />
            <FiEdit3 size={22} />
            <FiType size={22} />
            <FiMusic
              size={22}
              onClick={() => setIsMusicModalOpen(true)}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>

        {/* Media */}
        {media &&
          (media.type === "video" ? (
            <video src={media.url} className={styles.storyMedia} controls />
          ) : (
            <img src={media.url} alt="story" className={styles.storyMedia} />
          ))}

        {/* Hiển thị tên nhạc đã chọn */}
        {selectedMusic && (
          <div className={styles.musicInfo}>
            🎵 {selectedMusic.title} - {selectedMusic.artist}
          </div>
        )}

        {/* Footer */}
        <div className={styles.footer}>
          <button className={styles.addBtn}>
            <FiPlus size={30} style={{ marginRight: 8 }} />
            Thêm vào tin của bạn
          </button>
        </div>
      </div>

      {/* Modal chọn nhạc */}
      {isMusicModalOpen && (
        <MusicModal
          onClose={() => setIsMusicModalOpen(false)}
          onSelect={(song) => setSelectedMusic(song)}
        />
      )}
    </div>
  );
};

export default CreateStory;
