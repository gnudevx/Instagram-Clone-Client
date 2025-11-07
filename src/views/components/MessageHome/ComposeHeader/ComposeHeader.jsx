import React from 'react';
import { AiOutlineClose } from "react-icons/ai";      // Thay cho X (close)
import { FiChevronLeft } from "react-icons/fi";
import styles from './ComposeHeader.module.css';
import PropTypes from 'prop-types';

export default function ComposeHeader({ onClose, onBack, hideBackButton = false }) {
    return (
        <div className={styles['message-popup__header']}>
            <div className={styles['message-popup__header-left']}>
                {!hideBackButton && (
                    <button onClick={onBack} className={styles['message-popup__button']}>
                        <FiChevronLeft size={25} />
                    </button>
                )}
                <h2 className={`${styles['message-popup__title']} ${hideBackButton ? styles['centered-title'] : ''}`}>
                    New message
                </h2>
            </div>
            <button
                className={styles['message-popup__button']}
                title="Close"
                onClick={onClose}>
                <AiOutlineClose size={20} />
            </button>
        </div>
    );
}
ComposeHeader.propTypes = {
    onClose: PropTypes.func.isRequired,
    onBack: PropTypes.func.isRequired,
    hideBackButton: PropTypes.bool, // Optional prop to hide the back button
};