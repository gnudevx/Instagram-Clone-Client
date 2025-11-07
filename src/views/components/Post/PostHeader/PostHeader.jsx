// khai báo các thành phần cần thiết
import React from "react";
import PropTypes from "prop-types";
import OptionModal from "@view/components/OptionModal/OptionModal";
import styles from "./PostHeader.module.css";
import { usePostHeaderViewModel } from "@viewmodel/HomePageViewModel/PostViewModel/PostHeaderViewModel";
// Khai báo PostHeader gồm các thành phần như:
// avatar, username, time
// PostHeader sẽ nhận các props như:
// avatar (ảnh đại diện của người dùng) 
// username (tên người dùng)
// time (thời gian đăng bài viết)
const PostHeader = ({ avatar, username, time }) => {
  // Sử dụng ViewModel để quản lý trạng thái modal
  // isModalOpen (kiểm tra xem modal có mở hay không)
  // openModal (hàm mở modal)
  // closeModal (hàm đóng modal)
  const { isModalOpen, openModal, closeModal } = usePostHeaderViewModel();
  // Trả về giao diện của PostHeader
  return (
    <div className={styles["home-page__post-header"]}>
      <div className={styles["home-page__user-info"]}>
        <div className={styles["home-page__avatar-ring"]}>
          <img
            src={avatar}
            alt="user"
            className={styles["home-page__avatar"]}
          />
        </div>
        <div className={styles["home-page__user-meta"]}>
          <p className={styles["home-page__username"]}>{username}</p>
          <span className={styles["home-page__time"]}>{time}</span>
        </div>
      </div>
      <div className={styles["home-page__post-options"]}>
        <button onClick={openModal}>⋯</button>
      </div>

      <OptionModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

PostHeader.propTypes = {
  avatar: PropTypes.string.isRequired,
  username: PropTypes.string.isRequired,
  time: PropTypes.string.isRequired,
};

export default PostHeader;
