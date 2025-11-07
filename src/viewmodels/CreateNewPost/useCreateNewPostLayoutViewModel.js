// file: viewmodels/CreateNewPost/useCreateNewPostPageViewModel.js

import { useState, useRef } from 'react';

// Hàm tiện ích có thể được đặt ở đây hoặc import từ file khác
const getCroppedImg = (imageSrc, pixelCrop) => {
  const image = new Image();
  image.src = imageSrc;
  image.setAttribute('crossOrigin', 'anonymous');
  return new Promise((resolve, reject) => {
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = pixelCrop.width;
      canvas.height = pixelCrop.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }
      ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
      );
      resolve(canvas.toDataURL('image/jpeg'));
    };
    image.onerror = (error) => reject(error);
  });
};

const useCreateNewPostPageViewModel = ({ onForceClose }) => {
  // ... (Tất cả state đều giữ nguyên)
  const fileInputRef = useRef(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const dragItemIndex = useRef(null);
  const currentItem = selectedItems[currentIndex];
  const [step, setStep] = useState('select');
  const [showDiscardModal, setShowDiscardModal] = useState(false);
  const [pendingStep, setPendingStep] = useState(null);
  const [resetKey, setResetKey] = useState(0);
  const [showRemoveItemModal, setShowRemoveItemModal] = useState(false);
  const [pendingRemoveIndex, setPendingRemoveIndex] = useState(null);
  const [pendingMediaType, setPendingMediaType] = useState(null);
  const removeItemCallbackRef = useRef(null);
  const [finalCropPixels, setFinalCropPixels] = useState(null);

  // ... (Tất cả các hàm từ handleFileClick đến handleDropFiles giữ nguyên)
  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChangeRaw = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      console.log('Raw file selected:', files[0]);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    const fileReadPromises = files.map((file) => {
      return new Promise((resolve, reject) => {
        if (file.type.startsWith('image')) {
          const img = new Image();
          const url = URL.createObjectURL(file);
          img.onload = () => {
            resolve({
              url,
              type: 'image',
              naturalWidth: img.naturalWidth,
              naturalHeight: img.naturalHeight,
              aspectRatio: img.naturalWidth / img.naturalHeight,
              crop: { x: 0, y: 0 },
              zoom: 1,
              croppedAreaPixels: null,
              cachedCroppedUrl: null,
            });
          };
          img.onerror = (err) => reject(err);
          img.src = url;
        } else if (file.type.startsWith('video')) {
          resolve({
            url: URL.createObjectURL(file),
            type: 'video',
            naturalWidth: null,
            naturalHeight: null,
            crop: { x: 0, y: 0 },
            zoom: 1,
            aspectRatio: 16 / 9,
            croppedAreaPixels: null,
            cachedCroppedUrl: null,
          });
        } else {
          resolve(null);
        }
      });
    });

    Promise.all(fileReadPromises)
      .then((newItems) => {
        const validNewItems = newItems.filter((item) => item);
        if (validNewItems.length > 0) {
          setSelectedItems((prev) => [...prev, ...validNewItems]);
          setCurrentIndex(selectedItems.length + validNewItems.length - 1);
          setStep('crop');
          handleFileChangeRaw(e);
        }
      })
      .catch(console.error);
  };

  const handleDropFiles = (e) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const files = Array.from(e.dataTransfer.files || []);
    const validFiles = files.filter(
      (file) => file.type.startsWith('image') || file.type.startsWith('video')
    );
    const fileReadPromises = validFiles.map((file) => {
      return new Promise((resolve, reject) => {
        if (file.type.startsWith('image')) {
          const img = new Image();
          const url = URL.createObjectURL(file);
          img.onload = () => {
            resolve({
              url,
              type: 'image',
              naturalWidth: img.naturalWidth,
              naturalHeight: img.naturalHeight,
              aspectRatio: img.naturalWidth / img.naturalHeight,
              crop: { x: 0, y: 0 },
              zoom: 1,
              croppedAreaPixels: null,
              cachedCroppedUrl: null,
            });
          };
          img.onerror = (err) => reject(err);
          img.src = url;
        } else if (file.type.startsWith('video')) {
          // Video logic
          resolve(null);
        }
      });
    });

    Promise.all(fileReadPromises)
      .then((newItems) => {
        const validNewItems = newItems.filter((item) => item);
        if (validNewItems.length > 0) {
          setSelectedItems((prev) => [...prev, ...newItems]);
          setCurrentIndex(selectedItems.length + validNewItems.length - 1);
          setStep('crop');
        }
      })
      .catch(console.error);
  };

  // HÀM UPDATE "THÔNG MINH" (Logic này vẫn đúng)
  const updateItemEditState = (index, newState) => {
    if (newState.croppedAreaPixels) {
      setFinalCropPixels(newState.croppedAreaPixels);
    } else {
      setFinalCropPixels(null);
    }

    setSelectedItems((currentItems) => {
      const newItems = [...currentItems];
      if (newItems[index]) {
        newItems[index] = { ...newItems[index], ...newState, cachedCroppedUrl: null };
      }
      return newItems;
    });
  };

  // HÀM NEXT ĐÃ SỬA LỖI (Quan trọng nhất)
  const handleNext = async () => {
    if (step === 'select' && selectedItems.length > 0) {
      setStep('crop');
      return; // Dừng lại sau khi chuyển bước
    }

    if (step === 'crop') {
      try {
        if (currentItem && finalCropPixels && !currentItem.cachedCroppedUrl) {
          const croppedImageUrl = await getCroppedImg(currentItem.url, finalCropPixels);

          // === PHẦN SỬA LỖI QUAN TRỌNG NHẤT ===
          // Cập nhật thẳng vào state selectedItems, KHÔNG gọi lại updateItemEditState
          setSelectedItems((prevItems) => {
            const newItems = [...prevItems];
            if (newItems[currentIndex]) {
              newItems[currentIndex] = {
                ...newItems[currentIndex],
                cachedCroppedUrl: croppedImageUrl,
                croppedAreaPixels: finalCropPixels,
              };
            }
            return newItems;
          });
        }
        setStep('preview');
      } catch (e) {
        console.error('Failed to create cropped image:', e);
      }
    }
  };

  // ... (Tất cả các hàm còn lại từ handleReset đến cuối đều giữ nguyên không đổi)
  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setSelectedItems([]);
    setCurrentIndex(0);
  };

  const handleInterceptedClose = () => {
    if (selectedItems.length === 0) {
      onForceClose();
    } else {
      setShowDiscardModal(true);
      setPendingStep(null);
    }
  };

  const handleRequestRemoveItem = (index, callback, mediaType) => {
    setPendingRemoveIndex(index);
    removeItemCallbackRef.current = callback;
    setPendingMediaType(mediaType);
    setShowRemoveItemModal(true);
  };

  const handleConfirmRemoveItem = () => {
    if (removeItemCallbackRef.current) {
      removeItemCallbackRef.current(pendingRemoveIndex);
    }
    setPendingRemoveIndex(null);
    setPendingMediaType(null);
    setShowRemoveItemModal(false);
  };

  const handleConfirmedRemoveLogic = (indexToRemove) => {
    const updated = selectedItems.filter((_, i) => i !== indexToRemove);
    setSelectedItems(updated);
    if (currentIndex >= updated.length) {
      setCurrentIndex(Math.max(0, updated.length - 1));
    }
    if (updated.length === 0) {
      setStep('select');
    }
  };

  const handleRemoveItem = (index) => {
    const item = selectedItems[index];
    if (!item) return;
    handleRequestRemoveItem(index, handleConfirmedRemoveLogic, item.type);
  };

  const handleCancelRemoveItem = () => {
    setPendingRemoveIndex(null);
    setPendingMediaType(null);
    setShowRemoveItemModal(false);
  };

  const handleDiscard = () => {
    setShowDiscardModal(false);
    if (pendingStep) {
      if (pendingStep === 'select') {
        handleReset();
        setStep('select');
      }
      setPendingStep(null);
    } else {
      onForceClose();
      handleReset();
      setStep('select');
    }
  };

  const handleCancelDiscard = () => {
    setShowDiscardModal(false);
    setPendingStep(null);
  };

  const handleBack = () => {
    if (step === 'crop') {
      setPendingStep('select');
      setShowDiscardModal(true);
    } else if (step === 'preview') {
      setStep('crop');
    }
  };

  const handleDragStart = (index) => {
    dragItemIndex.current = index;
  };

  const handleDrop = (dropIndex) => {
    const dragIndex = dragItemIndex.current;
    if (dragIndex === null || dragIndex === dropIndex) return;

    const updated = [...selectedItems];
    const [draggedItem] = updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, draggedItem);

    setSelectedItems(updated);
    dragItemIndex.current = null;
    setCurrentIndex(dropIndex);
  };

  const toggleThumbnail = () => setShowThumbnails((prev) => !prev);
  const nextMedia = () =>
    setCurrentIndex((prev) => (prev < selectedItems.length - 1 ? prev + 1 : 0));
  const prevMedia = () =>
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : selectedItems.length - 1));

  return {
    fileInputRef,
    handleFileClick,
    handleFileChangeRaw,
    selectedItems,
    currentIndex,
    currentItem,
    showThumbnails,
    isDraggingFile,
    setIsDraggingFile,
    handleFileChange,
    handleDropFiles,
    handleRemoveItem,
    handleDragStart,
    handleDrop,
    setCurrentIndex,
    toggleThumbnail,
    nextMedia,
    prevMedia,
    updateItemEditState,
    step,
    setStep,
    resetKey,
    showDiscardModal,
    handleInterceptedClose,
    handleBack,
    handleNext,
    handleDiscard,
    handleCancelDiscard,
    showRemoveItemModal,
    pendingMediaType,
    handleRequestRemoveItem,
    handleConfirmRemoveItem,
    handleCancelRemoveItem,
  };
};

export default useCreateNewPostPageViewModel;
