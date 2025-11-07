import React, { useState } from "react";
import styles from "./ComposeSuggestForm.module.css"; // CSS module cho form gợi ý
import { IoMdCheckmark } from "react-icons/io";       // Icon dấu tick
import { AiOutlineClose } from "react-icons/ai";      // Icon dấu X để xóa
import conversations from "./../../../../viewmodels/data/dataUsers.js"; // Dữ liệu danh sách gợi ý người dùng
import PropTypes from "prop-types";

// Component chính
export default function ComposeForm({ onCreateConversation, setShowPopup }) {
    // State lưu danh sách user được chọn
    const [selectedUsers, setSelectedUsers] = useState([]);

    // Hàm toggle chọn/bỏ chọn một user
    const toggleCheckbox = (user) => {
        setSelectedUsers((prev) =>
            // Nếu user đã có trong danh sách -> bỏ ra
            prev.find((u) => u.id === user.id)
                ? prev.filter((u) => u.id !== user.id)
                // Nếu chưa có -> thêm vào
                : [...prev, user]
        );
    };

    // Tạo mảng suggestedUsers từ conversations
    // Lấy id + toàn bộ thông tin user từ mỗi conversation
    const suggestedUsers = conversations.map((conv) => ({
        id: conv.id,
        ...conv.user,
    }));

    // Hàm xóa user khỏi danh sách selectedUsers
    const removeUser = (id) => {
        setSelectedUsers((prev) => prev.filter((u) => u.id !== id));
    };

    return (
        <div className={styles["compose-form"]}>
            {/* Phần hiển thị ô "To:" và chip tên người được chọn */}
            <div className={styles["compose-form__to"]}>
                <label className={styles["compose-form__label"]}>To:</label>
                <div className={styles["compose-form__chips-wrapper"]}>
                    {selectedUsers.map((user) => (
                        <div key={user.id} className={styles["compose-form__chip"]}>
                            {user.name}
                            <button
                                className={styles["compose-form__chip-remove"]}
                                onClick={() => removeUser(user.id)}
                            >
                                <AiOutlineClose size={20} />
                            </button>
                        </div>
                    ))}
                    {/* Input search (hiện tại chưa xử lý filter) */}
                    <input
                        type="text"
                        placeholder="Search..."
                        className={styles["compose-form__input"]}
                    />
                </div>
            </div>

            {/* Danh sách gợi ý */}
            <div className={styles["compose-form__suggested-list"]}>
                <div className={styles["compose-form__suggested-label"]}>Suggested</div>
                {suggestedUsers.map((user) => {
                    // Kiểm tra user này có đang được chọn không
                    const isChecked = selectedUsers.some((u) => u.id === user.id);
                    return (
                        <div
                            key={user.id}
                            className={styles["compose-form__user"]}
                            onClick={() => toggleCheckbox(user)}
                        >
                            <div className={styles["compose-form__user-left"]}>
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className={styles["compose-form__avatar"]}
                                />
                                <span className={styles["compose-form__name"]}>
                                    {user.name}
                                </span>
                            </div>
                            <div className={styles["compose-form__checkbox-wrapper"]}>
                                <input
                                    type="checkbox"
                                    className={styles["compose-form__checkbox"]}
                                    checked={isChecked}
                                    readOnly // tránh warning uncontrolled input
                                />
                                {isChecked && (
                                    <IoMdCheckmark className={styles["compose-form__check-icon"]} />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Footer chứa nút Chat */}
            <div className={styles["compose-form__footer"]}>
                <button
                    onClick={() => {
                        if (selectedUsers.length > 0) {
                            // Gọi callback để tạo conversation
                            onCreateConversation(selectedUsers);
                            // Đóng popup
                            setShowPopup(false);
                        }
                    }}
                    className={styles["compose-form__submit"]}
                >
                    Chat
                </button>
            </div>
        </div>
    );
}

// Kiểm tra kiểu props
ComposeForm.propTypes = {
    onCreateConversation: PropTypes.func.isRequired,
    setShowPopup: PropTypes.func.isRequired,
};
