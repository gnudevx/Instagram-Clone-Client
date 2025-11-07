import React from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { IoEyeOffOutline } from "react-icons/io5";
import { FaChevronRight } from "react-icons/fa6";
import styles from "./MessageRequests.module.css";
import PropTypes from "prop-types";
const MessageRequests = ({ setOnBack, setIsRequest }) => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <FaArrowLeft
                    size={20}
                    className={styles["backIcon"]}
                    onClick={() => {
                        setOnBack(true);
                        setIsRequest(false);
                    }}
                />

                <h2 className={styles["title"]}>Message requests</h2>
            </div>

            <div className={styles["item"]}>
                <div className={styles["iconCircle"]}>
                    <IoEyeOffOutline Off size={24} />
                </div>
                <span className={styles["label"]}>Hidden Requests</span>
                <FaChevronRight size={20} className={styles["chevron"]} />
            </div>

        </div>
    );
};
MessageRequests.propTypes = {
    setOnBack: PropTypes.bool.isRequired,
    setIsRequest: PropTypes.bool.isRequired
};
export default MessageRequests;