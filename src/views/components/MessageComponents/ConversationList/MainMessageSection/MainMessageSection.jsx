import React from "react";
import styles from "./MainMessageSection.module.css";
import MessageList from "@/views/components/MessageHome/MessageList/MessageList.jsx";
import PropTypes from "prop-types";

export default function MainMessageSection({ setIsRequest, setSelectedConversation, setIsModalOpenNote, conversations }) {
    return (
        <div className={styles["main-message-section"]}>
            <div className={styles["header"]}>
                <h2 className={styles["header__label"]}>Messages</h2>
                <button className={styles["header__button"]} onClick={() => setIsRequest(true)}>
                    Requests
                </button>
            </div>
            <div className={styles["list-wrapper"]}>
                <MessageList
                    conversations={conversations}
                    setSelectedConversation={setSelectedConversation}
                    setIsModalOpenNote={setIsModalOpenNote}
                />
            </div>
        </div>
    );
}

MainMessageSection.propTypes = {
    setIsRequest: PropTypes.func.isRequired,
    setSelectedConversation: PropTypes.func.isRequired,
    setIsModalOpenNote: PropTypes.func.isRequired,
    conversations: PropTypes.array.isRequired,
};
