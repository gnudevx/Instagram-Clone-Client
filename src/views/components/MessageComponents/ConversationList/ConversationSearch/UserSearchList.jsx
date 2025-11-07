import React from "react";
import UserSearchItem from "./UserSearchItem.jsx";
import styles from "./UserSearchList.module.css";
import dataUsers from "@../../viewmodels/data/dataUsers.js";
export default function UserSearchList() {
    const users = dataUsers.map(conversations => conversations.user); // Assuming dataUsers is an array of user objects
    return (
        <div className={styles["user-search-list"]}>
            {users.map(user => (
                <UserSearchItem key={user.username} user={user} />
            ))}
        </div>
    );
}