import React from 'react';
import PropTypes from 'prop-types';
import CenteredModal from '@/views/components/CenteredModal/CenteredModal';
import styles from './ProfileNoteModal.module.css';

// Component ProfileNoteModal: Cho phép người dùng tạo và chia sẻ ghi chú ngắn.
// Có thể hiển thị dưới dạng modal overlay hoặc nhúng trực tiếp trong cửa sổ.
const ProfileNoteModal = ({
  isOpen, // Trạng thái đóng/mở modal
  handleClose, // Hàm đóng modal
  note, // Dữ liệu ghi chú
  noteRef, // Tham chiếu đến ô nhập liệu ghi chú
  charCount, // Số ký tự hiện tại
  user, // Thông tin người dùng
  handleNoteInput, // Hàm xử lý nhập liệu
  useOverlay = true, // Quyết định hiển thị dưới dạng overlay hay không
}) => {
  // Chọn Wrapper component dựa trên 'useOverlay' (Modal hoặc div)
  const Wrapper = useOverlay ? CenteredModal : 'div';
  // Định nghĩa props cho Wrapper, chỉ áp dụng cho CenteredModal
  const wrapperProps = useOverlay
    ? { isOpen, style: { width: '40%', height: '60%' }, onClose: handleClose }
    : {};

  return (
    // Wrapper chính của modal hoặc nội dung
    <Wrapper {...wrapperProps}>
      {/* Container chính với style tùy thuộc vào chế độ hiển thị (overlay/in-window) */}
      <div className={useOverlay ? styles['note-modal'] : styles['note-modal__in-window']}>
        {/* Phần header cố định của modal */}
        <div className={styles['note-modal__header-fixed']}>
          {/* Header chứa các điều khiển cơ bản */}
          <div className={styles['note-modal__header']}>
            {/* Nút đóng modal */}
            <button className={styles['note-modal__close']} onClick={handleClose}>
              &times;
            </button>
            {/* Tiêu đề modal */}
            <h3 className={styles['note-modal__title']}>New note</h3>
            {/* Nút "Share", vô hiệu hóa nếu nội dung ghi chú rỗng */}
            <button
              className={styles['note-modal__submit']}
              disabled={!note.content || note.content.trim() === ''}
            >
              Share
            </button>
          </div>
        </div>
        {/* Phần thân của modal chứa khu vực nhập liệu và thông tin chia sẻ */}
        <div className={styles['note-modal__body']}>
          {/* Khu vực avatar và ô nhập liệu ghi chú */}
          <div className={`${styles.profileHeader__avatar} ${styles['note-modal__body-content']}`}>
            <img src={user.avatarUrl} alt="Profile" className={styles.profileHeader__avatarImg} />
            <button className={styles['note-modal__emoji']}>😊</button>
            {/* Vùng nhập liệu chính cho ghi chú (contentEditable) */}
            <div className={styles.profileHeader__note}>
              <div className={styles['note-modal__textarea-wrapper']}>
                <div
                  ref={noteRef}
                  contentEditable="true"
                  onInput={handleNoteInput}
                  className={styles['note-modal__textarea']}
                  data-placeholder="Share a thought..."
                />
              </div>
              {/* Input ẩn để chứa nội dung ghi chú */}
              <input type="hidden" name="postContent" id="postContentHidden" />
            </div>
          </div>
          {/* Hiển thị số ký tự nếu có */}
          {charCount && <div className={styles['char-count']}>{charCount}</div>}
          {/* Thông tin về đối tượng chia sẻ ghi chú */}
          <p className={styles['note-modal__shared-text']}>
            👥 Shared with <span>followers you follow back</span> ⌄
          </p>
        </div>
      </div>
    </Wrapper>
  );
};

// Định nghĩa PropTypes cho các props của component để kiểm tra kiểu dữ liệu.
ProfileNoteModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  note: PropTypes.object.isRequired,
  noteRef: PropTypes.object.isRequired,
  charCount: PropTypes.number,
  user: PropTypes.object.isRequired,
  handleNoteInput: PropTypes.func.isRequired,
  useOverlay: PropTypes.bool.isRequired,
};

export default ProfileNoteModal;