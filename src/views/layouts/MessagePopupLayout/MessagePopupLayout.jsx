import React, { useState } from "react";
import MessageHeader from "../../components/MessageHome/MessageHeader/MessageHeader.jsx";
import MessageList from "../../components/MessageHome/MessageList/MessageList.jsx";
import styles from "./MessagePopupLayout.module.css"; // Assuming you have a CSS file for styles
import PropTypes from "prop-types";
import { LuSquarePen } from "react-icons/lu";
// import ComposeHeader from "../../components/MessageHome/ComposeHeader/ComposeHeader.jsx";
// import ComposeForm from "../../components/MessageHome/ComposeForm/ComposeForm.jsx";
import ComposePopup from "../../components/ComposePopupComponent/ComposePopup.jsx"; // Importing the ComposePopup component
import data from "./../../../viewmodels/data/dataUsers.js"
export default function MessagePopup({ onClose, isComposing, onCompose, onBack }) {
    const [conversations, setConversations] = useState(data);
    return (
        <div className={styles["message-popup"]}>
            {isComposing ? (
                <div className={styles["compose-popup-wrapper"]}>
                    <ComposePopup onClose={onClose} onBack={onBack} />
                </div>
            ) : (
                <>
                    <MessageHeader onClose={onClose} />
                    <MessageList conversations={conversations} setConversations={setConversations} />
                    <button className={styles["compose-button"]} onClick={onCompose}>
                        <LuSquarePen size={18} />
                    </button>
                </>
            )}
        </div>

    );
}
MessagePopup.propTypes = {
    onClose: PropTypes.func.isRequired, // Ensure onClose is a function
    isComposing: PropTypes.bool.isRequired, // Ensure isComposing is a boolean
    onCompose: PropTypes.func.isRequired, // Ensure onCompose is a function
    onBack: PropTypes.func.isRequired, // Ensure onBack is a function

};