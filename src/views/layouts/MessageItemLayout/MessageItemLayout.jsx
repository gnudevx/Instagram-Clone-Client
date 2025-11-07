import React from "react";
import styles from "./MessageItemLayout.module.css";
import clsx from "clsx";
import PropTypes from "prop-types";

export default function MessageItem({ msg, className = "", onClick }) {
    const isGroup = msg.isGroup;

    // Lấy thông tin hiển thị
    const name = isGroup
        ? msg.groupName || msg.users?.map(u => u.name).join(", ")
        : msg.user?.name || "Unknown";

    const avatar = isGroup
        ? msg.groupAvatar || "https://via.placeholder.com/40" // fallback ảnh nhóm
        : msg.user?.avatar || "https://via.placeholder.com/40";

    const lastMessage = msg.messages?.[msg.messages.length - 1];

    const messageText =
        lastMessage?.from === "me"
            ? `You: ${lastMessage.text}`
            : lastMessage?.text ?? "";

    return (
        <div className={clsx(styles["message-item"], className)} onClick={onClick}>
            <img
                src={avatar}
                alt="avatar"
                className={styles["message-item__avatar"]}
            />
            <div className={styles["message-item__info"]}>
                <div className={styles["message-item__name"]}>{name}</div>
                <div className={styles["message-item__preview"]}>
                    <span className={styles["message-item__text"]}>{messageText}</span>
                    <span className={styles["message-item__time"]}>
                        · {lastMessage?.time || ""}
                    </span>
                </div>
            </div>
        </div>
    );
}

MessageItem.propTypes = {
    msg: PropTypes.shape({
        isGroup: PropTypes.bool,
        groupName: PropTypes.string,
        groupAvatar: PropTypes.string,
        user: PropTypes.shape({
            name: PropTypes.string,
            avatar: PropTypes.string,
        }),
        users: PropTypes.arrayOf(
            PropTypes.shape({
                name: PropTypes.string,
                avatar: PropTypes.string,
            })
        ),
        messages: PropTypes.arrayOf(
            PropTypes.shape({
                text: PropTypes.string,
                from: PropTypes.string,
                time: PropTypes.string,
            })
        ),
    }).isRequired,
    className: PropTypes.string,
    onClick: PropTypes.func,
};