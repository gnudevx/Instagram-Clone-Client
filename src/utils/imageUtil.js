/**
 * Tạo một ảnh mới từ ảnh gốc và vùng đã cắt.
 * @param {string} imageSrc - URL của ảnh gốc.
 * @param {object} pixelCrop - Đối tượng chứa thông tin pixel của vùng cắt (từ onCropComplete).
 * @returns {Promise<string>} - Promise trả về URL blob của ảnh đã cắt.
 */
export const getCroppedImg = (imageSrc, pixelCrop) => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous'; // Cần thiết nếu ảnh từ nguồn khác
    image.src = imageSrc;
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('Could not get canvas context.'));
        return;
      }

      // Đặt kích thước canvas bằng kích thước của vùng cắt
      canvas.width = pixelCrop.width;
      canvas.height = pixelCrop.height;

      // Vẽ ảnh gốc lên canvas, nhưng chỉ vẽ phần đã được chọn
      ctx.drawImage(
        image,
        pixelCrop.x, // Tọa độ x bắt đầu cắt trên ảnh gốc
        pixelCrop.y, // Tọa độ y bắt đầu cắt trên ảnh gốc
        pixelCrop.width, // Chiều rộng của vùng cắt trên ảnh gốc
        pixelCrop.height, // Chiều cao của vùng cắt trên ảnh gốc
        0, // Tọa độ x để vẽ lên canvas (từ góc trên bên trái)
        0, // Tọa độ y để vẽ lên canvas
        pixelCrop.width, // Chiều rộng để vẽ lên canvas
        pixelCrop.height // Chiều cao để vẽ lên canvas
      );

      // Chuyển canvas thành URL blob để hiệu suất tốt hơn dataURL
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Canvas is empty'));
          return;
        }
        const fileUrl = window.URL.createObjectURL(blob);
        resolve(fileUrl);
      }, 'image/jpeg'); // Có thể đổi thành 'image/png' nếu cần
    };
    image.onerror = (error) => {
      reject(error);
    };
  });
};
