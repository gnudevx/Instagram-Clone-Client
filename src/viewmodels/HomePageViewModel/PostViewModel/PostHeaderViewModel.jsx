import { useState } from "react";

export const usePostHeaderViewModel = () => {
  const [isModalOpen, setIsModalOpen] = useState(false); // Trạng thái Modal
  const openModal = () => setIsModalOpen(true); //Mở modal
  const closeModal = () => setIsModalOpen(false); //Đóng Modal

  return {
    isModalOpen,
    openModal,
    closeModal,
  };
};
