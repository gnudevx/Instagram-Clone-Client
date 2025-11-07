import React from "react";
import PropTypes from "prop-types";
import { FiX, FiLink, FiFacebook, FiInstagram, FiMessageCircle } from "react-icons/fi";
import styles from "./ShareModal.module.css";
import { useShareModalViewModel } from "@viewmodel/HomePageViewModel/ShareModalViewModel"; 

const ShareModal = ({ isOpen, onClose }) => {
  const {
    searchQuery,
    users,
    handleSearchChange,
    handleShareOptionClick,
  } = useShareModalViewModel();

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <button onClick={onClose} className={styles.closeButton}>
            <FiX />
          </button>
          <h3>Chia sẻ</h3>
        </div>
        <div className={styles.searchSection}>
          <input
            type="text"
            placeholder="Tìm kiếm"
            value={searchQuery}
            onChange={handleSearchChange}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.userList}>
          {users.map((user, index) => (
            <div key={index} className={styles.userItem}>
              <img src={user.avatar} alt={user.name} className={styles.avatar} />
              <span>{user.name}</span>
            </div>
          ))}
        </div>
        <div className={styles.shareOptions}>
          <div className={styles.shareOption} onClick={() => handleShareOptionClick("Facebook")}>
            <FiFacebook className={styles.icon} />
            <span>Facebook</span>
          </div>
          <div className={styles.shareOption} onClick={() => handleShareOptionClick("Instagram")}>
            <FiInstagram className={styles.icon} />
            <span>Instagram</span>
          </div>
          <div className={styles.shareOption} onClick={() => handleShareOptionClick("Messenger")}>
            <FiMessageCircle className={styles.icon} />
            <span>Messenger</span>
          </div>
          <div className={styles.shareOption} onClick={() => handleShareOptionClick("Copy Link")}>
            <FiLink className={styles.icon} />
            <span>Sao chép liên kết</span>
          </div>
        </div>
      </div>
    </div>
  );
};

ShareModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ShareModal;
