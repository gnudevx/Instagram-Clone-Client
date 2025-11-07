
import React from "react";
import ComposeForm from "../MessageHome/ComposeSuggestForm/ComposeSuggestForm.jsx";
import ComposeHeader from "../MessageHome/ComposeHeader/ComposeHeader.jsx";
import styles from "./ComposePopup.module.css"; // Assuming you have a CSS module for styling
import PropTypes from "prop-types";

export default function ComposePopup({ onClose, onBack, variant = "bottom", onCreateConversation, setShowPopup }) {
    const hideBackButton = variant === "centered";
    const handleCreateGroup = (selectedUsers) => {
        onCreateConversation(selectedUsers);
        onClose();
    };

    return (
        <>
            {variant === "centered" ? (
                <div className={styles["overlay"]}>
                    <div className={`${styles["compose-popup_container"]} ${styles["centered"]}`}>
                        <ComposeHeader onClose={onClose} onBack={onBack} hideBackButton={hideBackButton} />
                        <ComposeForm onCreateConversation={handleCreateGroup} setShowPopup={setShowPopup} />
                    </div>
                </div>
            ) : (<div className={`${styles["compose-popup_container"]} ${styles["bottom"]}`}>
                <ComposeHeader onClose={onClose} onBack={onBack} hideBackButton={hideBackButton} />
                <ComposeForm />
            </div>)
            }
        </>
    );
}
ComposePopup.propTypes = {
    onCreateConversation: PropTypes.func.isRequired, // Ensure onCreateConversation is a function
    onClose: PropTypes.func.isRequired, // Ensure onClose is a function
    onBack: PropTypes.func.isRequired, // Ensure onBack is a function
    variant: PropTypes.oneOf(["centered", "bottom"]), // Ensure variant is one of the specified values
    setShowPopup: PropTypes.func.isRequired, // Ensure setShowPopup is a function
};