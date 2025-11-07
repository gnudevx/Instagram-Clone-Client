import React, { useState } from 'react';
import styles from './ConversationHeader.module.css';
import { LuSquarePen } from "react-icons/lu";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import ComposePopup from '../../../ComposePopupComponent/ComposePopup.jsx'; // Importing the ComposePopup component
import { SwitchAccountModal } from "../../../../components/SwitchAccountModal/SwitchAccountModal.jsx"
import PropTypes from 'prop-types';
const ConversationHeader = ({ onCreateConversation }) => {
    const [showPopup, setShowPopup] = useState(false);
    const [isSwitch, setIsSwitch] = useState(false);
    const handleOpen = () => setShowPopup(true);
    const handleClose = () => setShowPopup(false);
    const handleOpenSwitch = () => {
        setIsSwitch(true);
    }
    return (
        <>
            <div className={styles['conversation-header']}>
                <span className={styles['conversation-header__username']} onClick={handleOpenSwitch}>ducdungggg23  <MdOutlineKeyboardArrowDown /> </span>
                <button className={styles["compose-button"]} onClick={handleOpen} >
                    <LuSquarePen size={25} />
                </button>
            </div>
            {/* Hiển thị popup ở center */}
            {showPopup && (
                <>
                    <ComposePopup onCreateConversation={onCreateConversation} setShowPopup={setShowPopup} variant="centered" onClose={() => handleClose()} />
                </>
            )}
            {
                isSwitch && (
                    // <div className={styles["overlay"]}>
                    <SwitchAccountModal isOpen={isSwitch} onClose={() => setIsSwitch(false)} />
                    // </div>
                )
            }
        </>
    );
};
ConversationHeader.propTypes = {
    onCreateConversation: PropTypes.func.isRequired, // Ensure onCreateConversation is a function
};
export default ConversationHeader;