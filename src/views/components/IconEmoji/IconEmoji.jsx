import React, { useEffect } from "react";
import styles from "./IconEmoji.module.css"
import EmojiPicker from "emoji-picker-react";
import PropTypes from "prop-types";

const IconEmoji = ({ position = "bottom", onSelectEmoji, emojiWrapperRef, onClickOutside, align }) => {
    const positionClass = position === "top" ? "dropdownTop" : "dropdownBottom";

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                emojiWrapperRef.current &&
                !emojiWrapperRef.current.contains(event.target)
            ) {
                onClickOutside?.(); // Chỉ khi click ra ngoài mới gọi setShowEmoji(false)
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [emojiWrapperRef, onClickOutside]);
    const handleEmojiClick = (emojiData) => {
        onSelectEmoji(emojiData.emoji);
    };
    return (
        <div className={`${styles.dropdown} ${styles[positionClass]}`}>
            <div
                style={{
                    position: "absolute",
                    top: position === "top" ? "-300px" : "100%",
                    left: align === "left" ? "auto" : 0,
                    right: align === "left" ? 0 : "auto",
                    zIndex: 99999,
                }}
            >
                <EmojiPicker onEmojiClick={handleEmojiClick} height={280} width={280} className={styles.customEmojiPicker} />
            </div>
        </div>
    )
}
IconEmoji.propTypes = {
    position: PropTypes.string.isRequired,
    onSelectEmoji: PropTypes.func.isRequired,
    emojiWrapperRef: PropTypes.object.isRequired,
    onClickOutside: PropTypes.func,
    align: PropTypes.string.isRequired
};

export default IconEmoji;
