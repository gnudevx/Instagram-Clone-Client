import React from 'react';
import styles from './MessageHeader.module.css';
import PropTypes from 'prop-types';
import { AiOutlineClose } from "react-icons/ai";      // Thay cho X (close)
import { FiMaximize2 } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
export default function MessagePopup({ onClose }) {
    const navigate = useNavigate();
    return (
        <div className={styles['message-popup__header']}>
            <h2 className={styles['message-popup__title']}>Messages</h2>
            <div className={styles['message-popup__actions']}>
                <button
                    className={styles['message-popup__button']}
                    title="Fullscreen"
                >
                    <FiMaximize2 size={20} onClick={() => navigate('/messages')} />
                </button>
                <button
                    className={styles['message-popup__button']}
                    title="Close"
                    onClick={onClose}
                >
                    <AiOutlineClose size={25} strokeWidth={2.2} />
                </button>
            </div>
        </div>
    );
}
MessagePopup.propTypes = {
    onClose: PropTypes.func.isRequired, // Ensure onClose is a function
};
