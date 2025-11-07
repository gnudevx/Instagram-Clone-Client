import React from 'react';
import styles from './UserDetail.module.css';
import HeaderDetail from './../HeaderDetail.jsx';
import MuteDetailMessage from '../MuteDetailMessage';
import PropTypes from 'prop-types';
export default function UserDetail({ selectedUser, onDeleteChat, selectedConversation }) {
    return (
        <div className={styles.container}>
            <HeaderDetail />

            {/* Mute messages */}
            <div className={styles.section}>
                <MuteDetailMessage />
            </div>

            {/* Member Info */}
            <div className={styles.membersSection}>
                <p className={styles.sectionTitle}>Members</p>
                <div className={styles["containMember_section"]}>
                    <img src={selectedUser.avatar} alt="avatar" className={styles.avatar} />
                    <div className={styles.textInfo}>
                        <p className={styles.name}>{selectedUser.name}</p>
                        <p className={styles.username}>{selectedUser.username}</p>
                    </div>
                </div>
            </div>

            {/* footer Actions */}
            <div className={styles.footer}>
                <button className={styles.danger}>Report</button>
                <button className={styles.danger}>Block</button>
                <button className={styles.danger} onClick={() => onDeleteChat(selectedConversation.id)} >Delete chat</button>
            </div>
        </div>
    );
}
UserDetail.propTypes = {
    selectedUser: PropTypes.object.isRequired,
    onDeleteChat: PropTypes.func.isRequired,
    selectedConversation: PropTypes.object.isRequired,
};