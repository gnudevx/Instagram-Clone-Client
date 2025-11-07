import React from "react";
import PropTypes from "prop-types";
import styles from "./UserSearchItem.module.css";

export default function UserSearchItem({ user }) {
    return (
        <div className={styles["user-search-item"]}>
            <img src={user.avatar} alt={user.name} className={styles["user-search-item__avatar"]} />
            <div className={styles["user-search-item__info"]}>
                <div className={styles["user-search-item__name"]}>{user.name}</div>
                <div className={styles["user-search-item__username"]}>{user.username}</div>
            </div>
        </div>
    );
}

UserSearchItem.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string.isRequired,
        username: PropTypes.string.isRequired,
        avatar: PropTypes.string.isRequired,
    }).isRequired,
};