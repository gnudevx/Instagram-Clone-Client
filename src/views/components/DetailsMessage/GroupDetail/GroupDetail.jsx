import React from 'react';
import styles from './GroupDetail.module.css';
import HeaderDetail from './../HeaderDetail.jsx';
import MuteDetailMessage from './../MuteDetailMessage';
import PropTypes from 'prop-types';
export default function GroupDetail({ selectedUsers }) {
    console.log(selectedUsers);
    return (
        <div className={styles.container}>
            <HeaderDetail />

            <div className={styles.section}>
                <MuteDetailMessage />
            </div>

            <div className={styles.membersSection}><div className={styles["containMember_esction"]}>
                <p className={styles.sectionTitle}>Members</p>
                {selectedUsers?.map((member, index) => (
                    <div key={index} className={styles.memberRow}>
                        <img src={member.avatar} alt="avatar" className={styles.avatar} />
                        <div className={styles.textInfo}>
                            <p className={styles.name}>{member.name}</p>
                            <p className={styles.username}>{member.username}</p>
                        </div>
                    </div>
                ))}
            </div>
            </div>

            <div className={styles.footer}>
                <button className={styles.danger}>Leave chat</button>
                <span>You wont be able to send or receive messages unless someone adds you back to the chat. No one will be notified that you left the chat.</span>
                <button className={styles.danger}>Delete chat</button>
            </div>
        </div>
    );
}
GroupDetail.propTypes = {
    selectedUsers: PropTypes.arrayOf(
        PropTypes.shape({
            avatar: PropTypes.string.isRequired,
            name: PropTypes.string.isRequired,
            username: PropTypes.string,
        })
    ).isRequired,
};