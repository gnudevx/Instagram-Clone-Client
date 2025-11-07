import React from "react";
import styles from "./MessageList.module.css";
import MessageItem from "@/views/layouts/MessageItemLayout/MessageItemLayout";
import PropTypes from "prop-types";

export default function MessageList({ conversations, setSelectedConversation, setIsModalOpenNote }) {
    return (
        <div className={styles["message-popup__list"]}>
            {conversations.map((msg, index) => (
                <MessageItem
                    key={msg.id || index}
                    msg={msg}
                    onClick={() => {
                        setSelectedConversation(msg);
                        setIsModalOpenNote(false);
                    }}
                />
            ))}
        </div>
    );
}

MessageList.propTypes = {
    conversations: PropTypes.array.isRequired,
    setSelectedConversation: PropTypes.func.isRequired,
    setIsModalOpenNote: PropTypes.func.isRequired,
};
