import React from 'react';
import PropTypes from 'prop-types';
import CreatePostModalContent from '../CreatePostModalContent/CreatePostModalContent';
import styles from './CreateNewPostPage.module.css';
import CropView from '@/views/components/CreateNewPost/CropView/CropView';
import PreviewView from '@/views/components/CreateNewPost/PreviewView/PreviewView';

/**
 * Component CreateNewPostPage:
 * Quản lý quy trình tạo bài đăng mới qua các bước: chọn (select), cắt (crop), và xem trước (preview).
 *
 * Props:
 * @param {string} step - Bước hiện tại trong quy trình ('select', 'crop', hoặc 'preview').
 * @param {function} setStep - Hàm để cập nhật bước hiện tại.
 * @param {function} onRequestRemoveItem - Hàm callback khi yêu cầu xóa một item.
 */
const CreateNewPostPage = ({ viewModel }) => {
  // Sử dụng ViewModel để quản lý logic và trạng thái cho các bước tạo bài đăng.
  const {
    step,
    fileInputRef, // Ref để truy cập input[type="file"]
    handleFileClick, // Mở cửa sổ chọn file khi click
    handleFileChangeRaw, // Hàm xử lý thay đổi file gốc (raw)
    selectedItems, // Mảng các media (ảnh/video) đã chọn
    currentIndex, // Chỉ mục của media đang được chọn trong selectedItems
    currentItem, // Media hiện tại (selectedItems[currentIndex])
    showThumbnails, // Trạng thái hiển thị/ẩn thanh cuộn ảnh nhỏ
    isDraggingFile, // Cờ báo hiệu có đang kéo file hay không
    setIsDraggingFile, // Cập nhật trạng thái kéo file
    handleFileChange, // Xử lý thay đổi file (bao gồm cả raw)
    handleDropFiles, // Xử lý khi kéo thả file vào vùng chỉ định
    handleRemoveItem, // Xóa một media khỏi danh sách đã chọn
    handleDragStart, // Xử lý bắt đầu kéo (cho sắp xếp media)
    handleDrop, // Xử lý kết thúc kéo (cho sắp xếp media)
    setCurrentIndex, // Cập nhật chỉ mục media hiện tại
    toggleThumbnail, // Chuyển đổi trạng thái hiển thị thumbnail.
    nextMedia, // Chuyển sang media tiếp theo
    prevMedia, // Chuyển về media trước đó
    updateItemEditState, //Hàm chỉnh sửa cropview
  } = viewModel;
  console.log(selectedItems);
  return (
    <>
      {/* Bước "select": Cho phép người dùng chọn hoặc kéo thả file. */}
      {step === 'select' && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFile(true);
          }}
          onDragLeave={() => setIsDraggingFile(false)}
          onDrop={handleDropFiles}
          className={`${styles['create-post-select-wrapper']} ${
            isDraggingFile ? styles['dragging'] : ''
          }`}
        >
          <CreatePostModalContent
            handleFileClick={handleFileClick}
            handleFileChange={(e) => handleFileChange(e, handleFileChangeRaw)}
            fileInputRef={fileInputRef}
            selectedImage={currentItem?.url}
          />
        </div>
      )}
      {/* Bước "crop": Hiển thị giao diện cắt ảnh/video đã chọn. */}
      {step === 'crop' && selectedItems.length > 0 && (
        <CropView
          selectedItems={selectedItems}
          currentIndex={currentIndex}
          currentItem={currentItem}
          isDraggingFile={isDraggingFile}
          setIsDraggingFile={setIsDraggingFile}
          toggleThumbnail={toggleThumbnail}
          showThumbnails={showThumbnails}
          prevMedia={prevMedia}
          nextMedia={nextMedia}
          onDropFiles={handleDropFiles}
          onSelect={setCurrentIndex}
          onRemove={handleRemoveItem}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
          onFileChange={(e) => handleFileChange(e, handleFileChangeRaw)}
          onEditChange={(newState) => updateItemEditState(currentIndex, newState)}
        />
      )}
      {/* Bước "preview": Hiển thị bản xem trước cuối cùng của bài đăng. */}
      {step === 'preview' && selectedItems.length > 0 && (
        <PreviewView
          currentItem={currentItem} // Truyền item hiện tại
          selectedItems={selectedItems} // Truyền toàn bộ mảng
          prevMedia={prevMedia} // Truyền hàm điều hướng
          nextMedia={nextMedia} // Truyền hàm điều hướng
        />
      )}
    </>
  );
};

// Định nghĩa PropTypes cho các props của component để kiểm tra kiểu dữ liệu.
CreateNewPostPage.propTypes = {
  viewModel: PropTypes.object.isRequired,
};

export default CreateNewPostPage;
