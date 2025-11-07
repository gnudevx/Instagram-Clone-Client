import React from 'react';
import { useState } from 'react';
import MessagePopup from '../../layouts/MessagePopupLayout/MessagePopupLayout.jsx';
import styles from './MessageWidget.module.css'; // Assuming you have a CSS file for styles
import messages from "@/viewmodels/data/dataUsers.js"
import { LuMessageCircleMore } from "react-icons/lu";
export default function MessageWidget() {
    const [showPopup, setShowPopup] = useState(false);
    const [isComposing, setIsComposing] = useState(false);
    return (
        <>{!showPopup && (
            <div className={styles["message-widget"]}>
                <button
                    className={styles["message-widget__button"]} onClick={() => setShowPopup(true)}>
                    <LuMessageCircleMore size={20} /> Messages
                    <div className={styles["message-widget__avatars"]}>
                        {messages.slice(0, 3).map((msg, index) => (
                            <div key={index} className={styles["avatar-wrapper"]}>
                                <img
                                    src={msg.user.avatar}
                                    alt="avatar"
                                    className={styles["message-widget__avatar"]}
                                />
                                <span className={styles["tooltip"]}>{msg.user.name}</span>
                            </div>
                        ))}
                    </div>
                </button>
            </div>
        )}
            {showPopup && (
                <>
                    <MessagePopup onClose={() => setShowPopup(false)}
                        isComposing={isComposing}
                        onCompose={() => setIsComposing(true)}
                        onBack={() => setIsComposing(false)} />
                </>
            )}
        </>
    );
}