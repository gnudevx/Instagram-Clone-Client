import React from 'react';
import PropTypes from 'prop-types';
import styles from './DiscardPostModal.module.css';

/**
 * Component DiscardPostModal: Modal xác nhận hủy bỏ/thực hiện một hành động.
 *
 * Props:
 * @param {function} onDiscard - Hàm xử lý khi xác nhận hủy bỏ.
 * @param {function} onCancel - Hàm xử lý khi hủy bỏ thao tác.
 * @param {string} title - Tiêu đề của modal (mặc định 'Discard post?').
 * @param {string} message - Tin nhắn hiển thị trong modal (mặc định "If you leave, your edits won't be saved.").
 */
const DiscardPostModal = ({
  onDiscard,
  onCancel,
  title = 'Discard post?',
  message = "If you leave, your edits won't be saved.",
}) => {
  return (
    // Overlay nền để làm mờ nội dung phía sau modal.
    <div className={styles.overlay}>
      {/* Khung modal chứa nội dung. */}
      <div className={styles.modal}>
        {/* Tiêu đề của modal. */}
        <h3>{title}</h3>
        {/* Tin nhắn chi tiết. */}
        <p>{message}</p>
        {/* Nút "Discard" (hủy bỏ/xác nhận). */}
        <button className={styles.discard} onClick={onDiscard}>
          Discard
        </button>
        {/* Nút "Cancel" (hủy thao tác). */}
        <button className={styles.cancel} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
};

// PropTypes cho component.
DiscardPostModal.propTypes = {
  onDiscard: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  title: PropTypes.string,
  message: PropTypes.string,
};

export default DiscardPostModal;