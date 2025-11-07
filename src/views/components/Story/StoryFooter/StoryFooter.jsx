import React, { useState } from "react";
import PropTypes from "prop-types";
import { FiHeart, FiSend, FiEye } from "react-icons/fi";
import ComposePopup from "../../../components/ComposePopupComponent/ComposePopup.jsx";
import styles from "./StoryFooter.module.css";
import { useStoryFooterViewModel } from "@viewmodel/Story/useStoryFooterViewModel";
import ViewModal from "./ViewModal/ViewModal.jsx";

const StoryFooter = ({ uid, sid }) => {
  const {
    newReply,
    setNewReply,
    onSubmit,
    isLiked,
    onLikeToggle,
  } = useStoryFooterViewModel({ uid, sid });

  const [showComposePopup, setShowComposePopup] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  // Giả lập danh sách người xem
  const viewers = [
    { id: 1, username: "alice", avatar: "https://i.pravatar.cc/40?img=6" },
    { id: 2, username: "bob", avatar: "https://i.pravatar.cc/40?img=7" },
    { id: 3, username: "charlie", avatar: "https://i.pravatar.cc/40?img=8" },
  ];

  const viewCount = viewers.length;
  const isMyStory = uid === 0;

  return (
    <>
      {isMyStory ? (
        <div className={`${styles.storyFooter} ${styles.myStoryFooter}`}>
          <div
            className={styles.viewInfo}
            onClick={() => setShowViewModal(true)}
          >
            <FiEye size={18} />
            <span>{viewCount} lượt xem</span>
          </div>

          <FiSend
            className={styles.footerIcon}
            onClick={() => setShowComposePopup(true)}
          />
        </div>
      ) : (
        <div className={styles.storyFooter}>
          <input
            type="text"
            placeholder="Trả lời..."
            className={styles.footerInput}
            value={newReply}
            onChange={(e) => setNewReply(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          />

          <div className={styles.footerIcons}>
            <FiHeart
              className={`${styles.footerIcon} ${isLiked ? styles.liked : ""}`}
              onClick={onLikeToggle}
            />
            <FiSend
              className={styles.footerIcon}
              onClick={() => setShowComposePopup(true)}
            />
          </div>
        </div>
      )}

      {showViewModal && (
        <ViewModal viewers={viewers} onClose={() => setShowViewModal(false)} />
      )}

      {showComposePopup && (
        <ComposePopup
          onClose={() => setShowComposePopup(false)}
          onBack={() => setShowComposePopup(false)}
          variant="centered"
          onCreateConversation={(users) => {
            console.log("Tạo conversation với:", users);
          }}
          setShowPopup={setShowComposePopup}
        />
      )}
    </>
  );
};

StoryFooter.propTypes = {
  uid: PropTypes.number.isRequired,
  sid: PropTypes.number.isRequired,
};

export default StoryFooter;
