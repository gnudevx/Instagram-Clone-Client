import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import styles from "./OptionModal.module.css";

const OptionModal = ({ isOpen, onClose, context }) => {
  const modalRef = useRef(); //Ref tới container

  useEffect(() => {
    //Khi click bên ngoài khung
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose(); //Đóng modal
      }
    };

    // Thêm sự kiện khi click bên ngoài
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup the event listener when component unmounts or isOpen changes
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div ref={modalRef} className={styles.modal}>
        <ul className={styles.optionList}>
          {context === "comment" ? (
            <>
              <li className={styles.highlight} onClick={() => console.log("Report")}>Báo cáo</li>
              <li onClick={onClose}>Hủy</li>
            </>
          ) : context === "reel" ? (
            <>
              <li className={styles.highlight} onClick={() => console.log("Report Reel")}>Báo cáo</li>
              <li className={styles.highlight} onClick={() => console.log("Follow")}>Theo dõi</li>
              <li onClick={() => console.log("Go to post")}>Đi đến bài viết</li>
              <li onClick={() => console.log("Share")}>Chia sẻ lên...</li>
              <li onClick={() => console.log("Copy Reel Link")}>Sao chép liên kết Reels</li>
              <li onClick={() => console.log("Embed")}>Nhúng</li>
              <li onClick={() => console.log("About Reel Account")}>Giới thiệu về tài khoản này</li>
              <li onClick={onClose}>Hủy</li>
            </>
          ) : context === "story" ? (
            <>
              <li className={styles.highlight} onClick={() => console.log("Report Reel")}>Báo cáo là không phù hợp</li>
              <li onClick={() => console.log("About Reel Account")}>Giới thiệu về tài khoản này</li>
              <li onClick={onClose}>Hủy</li>
            </>
          ):(
              <>
                <li className={styles.highlight} onClick={() => console.log("Report")}>Báo cáo</li>
                <li className={styles.highlight} onClick={() => console.log("Unfollow")}>Bỏ theo dõi</li>
                <li onClick={() => console.log("Add to favorites")}>Thêm vào mục yêu thích</li>
                <li onClick={() => console.log("Go to post")}>Đi đến bài viết</li>
                <li onClick={() => console.log("Share")}>Chia sẻ lên...</li>
                <li onClick={() => console.log("Copy Link")}>Sao chép liên kết</li>
                <li onClick={() => console.log("Embed")}>Nhúng</li>
                <li onClick={() => console.log("About Account")}>Giới thiệu về tài khoản này</li>
                <li onClick={onClose}>Hủy</li>
              </>
            )}

        </ul>

      </div>
    </div>
  );
};

OptionModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  context: PropTypes.string,
};

export default OptionModal;
