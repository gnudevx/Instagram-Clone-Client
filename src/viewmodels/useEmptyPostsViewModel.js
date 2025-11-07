import { useState, useCallback, useRef } from 'react';

const useEmptyPostsViewModel = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const layoutRef = useRef();

  const handleModalClose = () => {
    if (layoutRef.current?.handleInterceptedClose) {
      layoutRef.current.handleInterceptedClose();
    } else {
      handleCloseModal(); // fallback
    }
  };

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return {
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    layoutRef,
    handleModalClose,
  };
};

export default useEmptyPostsViewModel;
