// src/views/components/Story/StoryCard/StoryCard.jsx
import React from "react";
import PropTypes from "prop-types";
import styles from "./StoryCard.module.css";

const StoryCard = ({ user, media, isActive, onClick }) => {
  return (
    <div
      className={`${styles.card} ${isActive ? styles.active : ""}`}
      onClick={onClick}
    >
      <img
        src={media.url}
        alt="story preview"
        className={styles.preview}
      />
      <div className={styles.userInfo}>
        <div className={styles.avatarRing}>
          <img src={user.avatar} alt={user.username} className={styles.avatar} />
        </div>
        <span className={styles.username}>{user.username}</span>
      </div>
    </div>
  );
};

StoryCard.propTypes = {
  user: PropTypes.shape({
    avatar: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
  }).isRequired,
  media: PropTypes.shape({
    url: PropTypes.string.isRequired,
    type: PropTypes.string,
  }).isRequired,
  isActive: PropTypes.bool,
  onClick: PropTypes.func,
};

export default StoryCard;
