import React from 'react';

import { IoCallOutline } from "react-icons/io5";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { RiInformation2Line } from "react-icons/ri";
import styles from './ChatHeader.module.css';
import PropTypes from 'prop-types';

function ChatHeader({ selectedConversation, showDetail, setShowDetail }) {
    if (!selectedConversation) return null; // hoặc hiển thị loading

    const isGroup = selectedConversation.isGroup;
    const users = isGroup
        ? selectedConversation.users || [] : selectedConversation.user ? [selectedConversation.user] : [];

    if (users.length === 0) return null;

    const displayName = isGroup
        ? users.map(u => u.name).join(' and ')
        : users[0]?.name;

    return (
        <div className={styles["chat-window__header"]}>
            <div className={styles["chat-window__header-left"]}>
                {users.slice(0, 2).map(user => (
                    <img
                        key={user.id}
                        src={user.avatar}
                        alt={user.name}
                        className={styles["avatar"]}
                    />
                ))}
                <div className={styles["user-info"]}>
                    <span className={styles["username"]}>{displayName}</span>
                    <span className={styles["status"]}>
                        {isGroup && users.length > 2
                            ? `${users.length} members`
                            : users.length === 1
                                ? users[0]?.username
                                : null}

                    </span>
                </div>
            </div>
            <div className={styles["chat-window__header-actions"]}>
                <IoCallOutline size={23} />
                <HiOutlineVideoCamera size={25} />
                <RiInformation2Line size={25} onClick={() => setShowDetail(!showDetail)} />
            </div>
        </div>
    );
}
ChatHeader.propTypes = {
    selectedConversation: PropTypes.shape({
        isGroup: PropTypes.bool,
        users: PropTypes.array,
        user: PropTypes.object,
    }).isRequired,
    showDetail: PropTypes.bool.isRequired,
    setShowDetail: PropTypes.func.isRequired,
};
export default ChatHeader;