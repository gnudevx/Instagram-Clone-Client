import React from "react";
import { FiX, FiMusic } from "react-icons/fi";
import PropTypes from "prop-types";
import styles from "./MusicModal.module.css";

const MusicModal = ({ onClose, onSelect }) => {
  const songs = [
    { title: "Sunflower", artist: "Post Malone" },
    { title: "Dance Monkey", artist: "Tones and I" },
    { title: "Blinding Lights", artist: "The Weeknd" },
    { title: "Peaches", artist: "Justin Bieber" },
  ];

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3>Chọn bài hát</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>
        <div className={styles.list}>
          {songs.map((song, idx) => (
            <div
              key={idx}
              className={styles.songItem}
              onClick={() => {
                onSelect(song);
                onClose();
              }}
            >
              <FiMusic size={18} style={{ marginRight: 8 }} />
              <div>
                <p className={styles.title}>{song.title}</p>
                <p className={styles.artist}>{song.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
MusicModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
};
export default MusicModal;
