import React, { useCallback, useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './CropView.module.css';
import { IoDuplicateOutline } from 'react-icons/io5';
import ThumbnailList from '@/views/components/CreateNewPost/ThumbnailList/ThumbnailList';
import Cropper from 'react-easy-crop';
import { FaSearchPlus } from 'react-icons/fa';
import { BiExpandAlt } from 'react-icons/bi';

/**
 * Component CropView:
 * Hiển thị giao diện để cắt hoặc điều chỉnh các file media (ảnh/video) đã chọn.
 * Cho phép xem trước media hiện tại, điều hướng giữa các media, và quản lý thumbnail.
 *
 * Props:
 * @param {array} selectedItems - Mảng chứa tất cả các media (ảnh/video) đã chọn.
 * @param {number} currentIndex - Chỉ mục của media đang được hiển thị.
 * @param {object} currentItem - Đối tượng media hiện tại (ảnh hoặc video).
 * @param {boolean} isDraggingFile - Trạng thái cho biết liệu có file đang được kéo vào vùng hay không.
 * @param {function} setIsDraggingFile - Hàm cập nhật trạng thái kéo file.
 * @param {function} toggleThumbnail - Hàm chuyển đổi hiển thị danh sách thumbnail.
 * @param {boolean} showThumbnails - Trạng thái hiển thị/ẩn danh sách thumbnail.
 * @param {function} prevMedia - Hàm để chuyển đến media trước đó.
 * @param {function} nextMedia - Hàm để chuyển đến media tiếp theo.
 * @param {function} onDropFiles - Hàm xử lý khi kéo thả file vào vùng.
 * @param {function} onSelect - Hàm xử lý khi chọn một thumbnail.
 * @param {function} onRemove - Hàm xử lý khi xóa một media.
 * @param {function} onDragStart - Hàm xử lý khi bắt đầu kéo thumbnail.
 * @param {function} onDrop - Hàm xử lý khi thả thumbnail để sắp xếp.
 * @param {function} onFileChange - Hàm xử lý khi có file mới được chọn thông qua input.
 */
const CropView = ({
  selectedItems,
  currentIndex,
  currentItem,
  isDraggingFile,
  setIsDraggingFile,
  toggleThumbnail,
  showThumbnails,
  prevMedia,
  nextMedia,
  onDropFiles,
  onSelect,
  onRemove,
  onDragStart,
  onDrop,
  onFileChange,
  onEditChange,
}) => {
  const aspectPanelRef = useRef(null);
  const aspectButtonRef = useRef(null);
  const zoomSliderRef = useRef(null);
  const zoomButtonRef = useRef(null);
  const [showAspectOptions, setShowAspectOptions] = useState(false);
  const [showZoomSlider, setShowZoomSlider] = useState(false);
  const onCropComplete = useCallback(
    (croppedArea, croppedAreaPixels) => {
      onEditChange({ croppedAreaPixels });
    },
    [onEditChange]
  );
  // ===  TẠO LOGIC ĐỂ PHÁT HIỆN CLICK RA NGOÀI ===
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Đóng panel tỷ lệ nếu click ra ngoài cả panel và nút của nó
      if (
        showAspectOptions &&
        aspectPanelRef.current &&
        !aspectPanelRef.current.contains(event.target) &&
        aspectButtonRef.current &&
        !aspectButtonRef.current.contains(event.target)
      ) {
        setShowAspectOptions(false);
      }

      // Đóng thanh trượt zoom nếu click ra ngoài cả thanh trượt và nút của nó
      if (
        showZoomSlider &&
        zoomSliderRef.current &&
        !zoomSliderRef.current.contains(event.target) &&
        zoomButtonRef.current &&
        !zoomButtonRef.current.contains(event.target)
      ) {
        setShowZoomSlider(false);
      }
    };

    // Thêm event listener khi component được mount
    document.addEventListener('mousedown', handleClickOutside);
    // Dọn dẹp event listener khi component bị unmount để tránh rò rỉ bộ nhớ
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAspectOptions, showZoomSlider]); // Chạy lại effect khi trạng thái hiển thị của panel thay đổi

  const aspectOptions = [
    { label: 'Original', value: currentItem.naturalWidth / currentItem.naturalHeight },
    { label: '1:1', value: 1 / 1 },
    { label: '4:5', value: 4 / 5 },
    { label: '16:9', value: 16 / 9 },
  ];

  const handleAspectSelect = (value) => {
    onEditChange({ aspectRatio: value });
    setShowAspectOptions(false); // Tự động ẩn panel sau khi chọn
  };

  // Hàm bật/tắt panel tỷ lệ, đảm bảo panel zoom bị tắt
  const toggleAspectPanel = () => {
    setShowZoomSlider(false);
    setShowAspectOptions((prev) => !prev);
  };

  // Hàm bật/tắt thanh trượt zoom, đảm bảo panel tỷ lệ bị tắt
  const toggleZoomSlider = () => {
    setShowAspectOptions(false);
    setShowZoomSlider((prev) => !prev);
  };

  // Hàm chính: Render media (video hoặc hình ảnh) dựa trên loại của item.
  const renderMedia = (item) => {
    if (!item) return null; // Trả về null nếu item không tồn tại
    // 1. Video
    if (item.type === 'video') {
      return (
        <video
          src={item.url}
          className={styles['create-post-preview-img']}
          controls
          muted
          autoPlay
          loop
        />
      );
    }

    // 2. Render Image với giao diện Cropper mới
    return (
      <div className={styles.cropperContainer}>
        <div className={styles.cropperArea}>
          <Cropper
            image={item.url}
            crop={item.crop} // Lấy từ prop
            zoom={item.zoom} // Lấy từ prop
            aspect={item.aspectRatio} // Lấy từ prop
            onCropChange={(crop) => onEditChange({ crop })} // Gọi hàm từ prop
            onZoomChange={(zoom) => onEditChange({ zoom })} // Gọi hàm từ prop
            onCropComplete={onCropComplete}
            cropShape="rect"
            showGrid={true}
            objectFit="contain"
            classes={{ cropAreaClassName: styles.customCropArea }}
          />
        </div>

        {/* Panel chọn tỷ lệ (hiển thị có điều kiện) */}
        {showAspectOptions && (
          <div ref={aspectPanelRef} className={styles.aspectOptionsPanel}>
            {aspectOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleAspectSelect(option.value)}
                className={`${styles.aspectOptionBtn} ${
                  item.aspectRatio === option.value ? styles.active : ''
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {/* Thanh trượt zoom (hiển thị có điều kiện) */}
        {showZoomSlider && (
          <div ref={zoomSliderRef} className={styles.zoomSliderContainer}>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={item.zoom} // Lấy từ prop
              onChange={(e) => onEditChange({ zoom: Number(e.target.value) })} // Gọi hàm từ prop
              className={styles.zoomSlider}
            />
          </div>
        )}

        {/* Thanh điều khiển dưới cùng */}
        <div className={styles.bottomControls}>
          <div className={styles.controlsGroup}>
            <button
              ref={aspectButtonRef}
              className={styles.controlBtn}
              onClick={toggleAspectPanel}
              title="Resize"
            >
              <BiExpandAlt size={20} />
            </button>
            <button
              ref={zoomButtonRef}
              className={styles.controlBtn}
              onClick={toggleZoomSlider}
              title="Zoom"
            >
              <FaSearchPlus size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    // Layout chính cho chế độ cắt/chỉnh sửa, với hiệu ứng kéo thả.
    <div
      className={`${styles['create-post-crop-layout']} ${isDraggingFile ? styles['dragging'] : ''}`}
    >
      {/* Vùng xem trước media, hỗ trợ kéo thả file. */}
      <div
        className={styles['create-post-preview-left']}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={onDropFiles}
      >
        {/* Nút điều hướng (trái/phải) chỉ hiển thị khi có nhiều hơn một media. */}
        {selectedItems.length > 1 && (
          <>
            <button className={styles['nav-btn-left']} onClick={prevMedia}>
              ‹
            </button>
            <button className={styles['nav-btn-right']} onClick={nextMedia}>
              ›
            </button>
          </>
        )}

        {/* Hiển thị media hiện tại (ảnh hoặc video). */}
        {renderMedia(currentItem)}

        {/* Nút chuyển đổi hiển thị danh sách thumbnail. */}
        <button className={styles['thumbnail-toggle-btn']} onClick={toggleThumbnail}>
          <IoDuplicateOutline size={20} />
        </button>

        {/* Danh sách thumbnail chỉ hiển thị khi showThumbnails là true. */}
        {showThumbnails && (
          <ThumbnailList
            items={selectedItems}
            currentIndex={currentIndex}
            onSelect={onSelect}
            onRemove={onRemove}
            onDragStart={onDragStart}
            onDrop={onDrop}
            onFileChange={onFileChange}
          />
        )}
      </div>
    </div>
  );
};

// Định nghĩa PropTypes để kiểm tra kiểu dữ liệu cho các props.
CropView.propTypes = {
  selectedItems: PropTypes.array.isRequired,
  currentIndex: PropTypes.number.isRequired,
  currentItem: PropTypes.object,
  isDraggingFile: PropTypes.bool.isRequired,
  setIsDraggingFile: PropTypes.func.isRequired,
  toggleThumbnail: PropTypes.func.isRequired,
  showThumbnails: PropTypes.bool.isRequired,
  prevMedia: PropTypes.func.isRequired,
  nextMedia: PropTypes.func.isRequired,
  onDropFiles: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  onDragStart: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onFileChange: PropTypes.func.isRequired,
  onEditChange: PropTypes.func.isRequired, // Thêm prop mới
};

export default CropView;
