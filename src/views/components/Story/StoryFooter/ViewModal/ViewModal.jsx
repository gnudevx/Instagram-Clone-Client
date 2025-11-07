import React from "react";
import PropTypes from "prop-types";
import styles from "./ViewModal.module.css";
import { FiX } from "react-icons/fi";

const ViewModal = ({ viewers, onClose }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Nút đóng góc phải */}
        <button className={styles.closeIcon} onClick={onClose}>
          <FiX size={20} />
        </button>

        <h3>Người đã xem</h3>
        <ul className={styles.viewerList}>
          {viewers.length > 0 ? (
            viewers.map((user) => (
              <li key={user.id} className={styles.viewerItem}>
                <img src={user.avatar} alt={user.username} />
                <span>{user.username}</span>
              </li>
            ))
          ) : (
            <li>Chưa có ai xem</li>
          )}
        </ul>

        {/* Nút đóng ở dưới vẫn giữ nguyên nếu cần */}
        <button className={styles.closeBtn} onClick={onClose}>
          Đóng
        </button>
      </div>
    </div>
  );
};

ViewModal.propTypes = {
  viewers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      username: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
    })
  ).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ViewModal;
