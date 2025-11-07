import React from 'react';
import styles from './MuteDetailMessage.module.css';
import { IoNotificationsOutline } from "react-icons/io5";
export default function MuteDetailMessage() {
    return (
        <div className={styles.section}>
            <div className={styles.row}>
                <div className={styles.left}>
                    <IoNotificationsOutline color='black' size={20} />
                    <span className={styles.label}>Mute messages</span>
                </div>
                <label className={styles.switch}>
                    <input type="checkbox" />
                    <span className={styles.slider}></span>
                </label>
            </div>
        </div>
    )
}