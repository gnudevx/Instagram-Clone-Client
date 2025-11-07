import React from 'react';
import styles from './HeaderDetail.module.css';

function HeaderDetail() {
    return (
        <div className={styles["HeaderDetail__header"]}>
            <h3 className={styles["title"]}>Details</h3>
        </div>
    );
}

export default HeaderDetail;