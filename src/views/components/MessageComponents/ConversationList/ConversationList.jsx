// ================== Import thư viện & component ==================
import React, { useState } from "react";
import ConversationHeader from "./ConversationHeader/ConversationHeader.jsx";
import ConversationSearch from "./ConversationSearch/ConversationSearch.jsx";
import ConversationProfileNote from "./ConversationProfileNote/ConversationProfileNote.jsx";
import styles from "./ConversationList.module.css"; // CSS module cho styling
import MainMessageSection from "./MainMessageSection/MainMessageSection.jsx";
import UserSearchItem from "./ConversationSearch/UserSearchList.jsx";
import PropTypes from "prop-types";

/**
 * @component ConversationList
 * @description
 * Hiển thị danh sách hội thoại, gồm:
 * - Header tạo cuộc trò chuyện mới
 * - Ô tìm kiếm người dùng/hội thoại
 * - Ghi chú hồ sơ
 * - Danh sách tin nhắn chính
 *
 * @param {Object} props
 * @param {Object} props.user - Thông tin người dùng hiện tại
 * @param {Function} props.setIsModalOpenNote - Hàm mở/đóng modal ghi chú
 * @param {Function} props.setIsRequest - Hàm chuyển chế độ sang tin nhắn yêu cầu
 * @param {Function} props.setSelectedConversation - Chọn cuộc trò chuyện
 * @param {Array} props.conversations - Danh sách các cuộc trò chuyện
 * @param {Function} props.setConversations - Cập nhật danh sách cuộc trò chuyện
 */
const ConversationList = ({
    user,
    setIsModalOpenNote,
    setIsRequest,
    setSelectedConversation,
    conversations,
    setConversations
}) => {
    // State kiểm soát chế độ "đang gõ tìm kiếm"
    const [isSuggestComposing, setIsSuggestComposing] = useState(false);

    return (
        <div className={styles["conversation-list"]}>
            {/* ========== Header + nút tạo cuộc trò chuyện ========== */}
            <ConversationHeader
                onCreateConversation={(selectedUsers) => {
                    if (selectedUsers.length === 1) {
                        // Nếu chỉ chọn 1 người, kiểm tra xem đã có hội thoại chưa
                        const existingConversation = conversations.find(
                            (conv) => conv.id === selectedUsers[0].id
                        );

                        if (existingConversation) {
                            // Nếu đã tồn tại → chọn cuộc trò chuyện đó
                            setSelectedConversation(existingConversation);
                        } else {
                            // Nếu chưa tồn tại → tạo mới
                            const newConversation = {
                                id: Date.now(),
                                isGroup: false,
                                user: selectedUsers[0],
                                messages: [],
                            };
                            setConversations((prev) => [...prev, newConversation]);
                            setSelectedConversation(newConversation);
                        }
                    } else if (selectedUsers.length > 1) {
                        // Nếu chọn nhiều người → tạo nhóm
                        const newGroup = {
                            id: Date.now(),
                            users: selectedUsers,
                            isGroup: true,
                            messages: [],
                        };
                        setConversations((prev) => [...prev, newGroup]);
                        setSelectedConversation(newGroup);
                    }
                }}
            />

            {/* ========== Ô tìm kiếm hội thoại/người dùng ========== */}
            <ConversationSearch
                isComposing={isSuggestComposing}
                onBack={() => setIsSuggestComposing(false)}
                onFocusSearch={() => setIsSuggestComposing(true)}
            />

            {/* ========== Nếu đang nhập tìm kiếm → hiện danh sách gợi ý người dùng ========== */}
            {isSuggestComposing ? (
                <UserSearchItem />
            ) : (
                <>
                    {/* Ghi chú hồ sơ */}
                    <ConversationProfileNote
                        user={user}
                        setIsModalOpenNote={setIsModalOpenNote}
                    />

                    {/* Danh sách tin nhắn chính */}
                    <MainMessageSection
                        conversations={conversations}
                        setIsRequest={setIsRequest}
                        setSelectedConversation={setSelectedConversation}
                        setIsModalOpenNote={setIsModalOpenNote}
                    />
                </>
            )}
        </div>
    );
};

// ================== Kiểm tra kiểu prop ==================
ConversationList.propTypes = {
    conversations: PropTypes.array.isRequired,
    setConversations: PropTypes.func.isRequired,
    user: PropTypes.object.isRequired,
    setIsModalOpenNote: PropTypes.func.isRequired,
    setIsRequest: PropTypes.func.isRequired, // Sửa lại thành func thay vì bool
    setSelectedConversation: PropTypes.func.isRequired,
};

export default ConversationList;
