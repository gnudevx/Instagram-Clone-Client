import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import styles from './CreateNewPostLayout.module.css';
import CreateNewPostHeader from '@/views/components/CreateNewPost/CreateNewPostHeader/CreateNewPostHeader';
import CreateNewPostPage from '@/views/pages/CreateNewPostPage/CreateNewPostPage/CreateNewPostPage';
import DiscardPostModal from '@/views/components/CreateNewPost/DiscardPostModal/DiscardPostModal';
import useCreateNewPostLayoutViewModel from '@/viewmodels/CreateNewPost/useCreateNewPostLayoutViewModel';
import clsx from 'clsx';

/**
 * Component CreateNewPostLayout: Quản lý tổng thể quy trình tạo bài đăng.
 *
 * Props:
 * @param {function} onForceClose - Hàm buộc đóng layout.
 */
const CreateNewPostLayout = forwardRef(({ onForceClose }, ref) => {
  // Lấy logic và trạng thái từ ViewModel.
  const viewModel = useCreateNewPostLayoutViewModel({ onForceClose }, ref);
  return (
    // Container chính của modal tạo bài đăng.
    <div
      className={clsx(
        styles['create-post-modal'],
        viewModel.step === 'preview' && styles.isPreviewing
      )}
    >
      {/* Header của modal, chứa nút điều hướng và đóng. */}
      <div className={styles['create-post-modal__header']}>
        <CreateNewPostHeader
          step={viewModel.step}
          onBack={viewModel.handleBack}
          onNext={viewModel.handleNext}
          onCloseCreateNewPost={viewModel.handleInterceptedClose}
        />
      </div>

      {/* Trang tạo bài đăng chính, hiển thị các bước chọn/cắt/xem trước. */}
      <CreateNewPostPage
        key={viewModel.resetKey} // Reset component khi thay đổi key
        viewModel={viewModel}
      />

      {/* Modal xác nhận hủy bài đăng (nếu hiển thị). */}
      {viewModel.showDiscardModal && (
        <DiscardPostModal
          title="Discard post?"
          message="If you leave, your edits won’t be saved."
          onDiscard={viewModel.handleDiscard}
          onCancel={viewModel.handleCancelDiscard}
        />
      )}

      {/* Modal xác nhận xóa ảnh/video (nếu hiển thị). */}
      {viewModel.showRemoveItemModal && (
        <DiscardPostModal
          title={viewModel.pendingMediaType === 'video' ? 'Discard video?' : 'Discard photo?'}
          message={
            viewModel.pendingMediaType === 'video'
              ? 'This will remove the video from your post.'
              : 'This will remove the photo from your post.'
          }
          onDiscard={viewModel.handleConfirmRemoveItem}
          onCancel={viewModel.handleCancelRemoveItem}
        />
      )}
    </div>
  );
});

// PropTypes cho component.
CreateNewPostLayout.propTypes = {
  onForceClose: PropTypes.func.isRequired,
};

CreateNewPostLayout.displayName = 'CreateNewPostLayout'; // Đặt displayName cho component forwardRef
export default CreateNewPostLayout;
