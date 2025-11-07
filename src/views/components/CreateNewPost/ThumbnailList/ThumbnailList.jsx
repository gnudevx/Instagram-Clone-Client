import React from 'react';
import PropTypes from 'prop-types';
import styles from './ThumbnailList.module.css';

/**
 * Component ThumbnailList: Hiển thị và quản lý danh sách thumbnail ảnh/video.
 *
 * Props:
 * @param {array} items - Danh sách media.
 * @param {number} currentIndex - Index thumbnail đang chọn.
 * @param {function} onSelect - Xử lý chọn thumbnail.
 * @param {function} onRemove - Xử lý xóa thumbnail.
 * @param {function} onDragStart - Xử lý bắt đầu kéo.
 * @param {function} onDrop - Xử lý thả.
 * @param {function} onFileChange - Xử lý thêm file mới.
 */
const ThumbnailList = ({
  items,
  currentIndex,
  onSelect,
  onRemove,
  onDragStart,
  onDrop,
  onFileChange,
}) => {
  return (
    // Container danh sách thumbnail.
    <div className={styles['thumbnail-container']}>
      {/* Render từng thumbnail. */}
      {items.map((item, index) => (
        // Wrapper thumbnail hỗ trợ kéo thả.
        <div
          key={index}
          className={styles['thumbnail-wrapper']}
          draggable
          onDragStart={() => onDragStart(index)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => onDrop(index)}
        >
          {/* Hiển thị video hoặc ảnh. */}
          {item.type === 'video' ? (
            <video
              src={item.url}
              className={`${styles['thumbnail']} ${
                index === currentIndex ? styles['active'] : ''
              }`}
              onClick={() => onSelect(index)}
              muted
            />
          ) : (
            <img
              src={item.url}
              className={`${styles['thumbnail']} ${
                index === currentIndex ? styles['active'] : ''
              }`}
              onClick={() => onSelect(index)}
              alt="thumbnail"
            />
          )}
          {/* Nút xóa thumbnail. */}
          <button
            className={styles['remove-thumbnail']}
            onClick={() => onRemove(index)}
          >
            ✕
          </button>
        </div>
      ))}
      {/* Nút thêm thumbnail mới. */}
      <label className={styles['add-thumbnail']}>
        +
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          style={{ display: 'none' }}
          onChange={onFileChange}
        />
      </label>
    </div>
  );
};

// PropTypes cho component.
ThumbnailList.propTypes = {
  items: PropTypes.array.isRequired,
  currentIndex: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  onDragStart: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onFileChange: PropTypes.func.isRequired,
};

export default ThumbnailList;