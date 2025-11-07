import React, { useState } from "react";
import ChatHeader from './ChatHeader/ChatHeader.jsx';
import styles from './ChatWindow.module.css';
import ProfileNoteModal from '@/views/components/Profile/ProfileNoteModal/ProfileNoteModal';
import PropTypes from "prop-types";
import ComposePopup from "../../../components/ComposePopupComponent/ComposePopup.jsx";
import ChatContent from "./ChatContent/ChatContent.jsx";
import ChatInputText from "./ChatInputText/ChatInputText.jsx";
import GroupDetail from './../../../components/DetailsMessage/GroupDetail/GroupDetail.jsx';
import UserDetail from './../../../components/DetailsMessage/UserDetail/UserDetail.jsx';

/**
 * @component ChatWindow
 * @description
 * Component chính hiển thị giao diện chat:
 * 1. Modal ghi chú hồ sơ (nếu mở)
 * 2. Giao diện cuộc trò chuyện (nếu có selectedConversation)
 * 3. Giao diện mặc định khi chưa chọn cuộc trò chuyện
 */
const ChatWindow = ({
    isModalOpenNote,
    setIsModalOpenNote,
    note,
    noteRef,
    charCount,
    user,
    handleNoteInput,
    selectedConversation,
    setConversations,
    setSelectedConversation
}) => {
    // Popup để gửi tin nhắn mới (ComposePopup)
    const [showPopup, setShowPopup] = useState(false);
    const handleClose = () => setShowPopup(false);
    const handleSendNewMessages = () => setShowPopup(true);

    // State hiển thị chi tiết người dùng/nhóm
    const [showDetail, setShowDetail] = useState(false);

    /**
     * Gửi tin nhắn mới vào cuộc trò chuyện đang chọn
     * @param {string} messageText - Nội dung tin nhắn
     * @param {string} type - Loại tin nhắn (text, image, ...)
     */
    const handleSendMessage = (messageText, type) => {
        if (!selectedConversation) return;

        const newMessage = {
            id: Date.now(),
            text: messageText,
            type,
            from: "me", // người gửi là mình
            time: '1p', // thời gian tạm
        };

        // Cập nhật cuộc trò chuyện đang active
        const updatedConversation = {
            ...selectedConversation,
            messages: [...selectedConversation.messages, newMessage],
        };

        // Đưa cuộc trò chuyện mới nhắn lên đầu danh sách
        setConversations((prev) => {
            const filtered = prev.filter(conv => conv.id !== updatedConversation.id);
            return [updatedConversation, ...filtered];
        });

        // Cập nhật lại conversation đang chọn
        setSelectedConversation(updatedConversation);
    };

    /**
     * Xóa cuộc trò chuyện
     * @param {number} id - ID cuộc trò chuyện
     */
    const handleDeleteChat = (id) => {
        setConversations(prev => prev.filter(c => c.id !== id));
        setSelectedConversation(null);
    };

    return (
        <div className={styles['chat-window']}>
            {/* Trường hợp modal ghi chú hồ sơ đang mở */}
            {isModalOpenNote ? (
                <ProfileNoteModal
                    isOpen={true}
                    handleClose={() => setIsModalOpenNote(false)}
                    note={note}
                    noteRef={noteRef}
                    charCount={charCount}
                    user={user}
                    handleNoteInput={handleNoteInput}
                    useOverlay={false}
                />
            ) : selectedConversation ? (
                // Trường hợp đã chọn một cuộc trò chuyện
                <>
                    <div className={`${styles.chatContainer} ${showDetail ? styles.showDetail : ''}`}>
                        {/* Header chat (tên, nút xem chi tiết) */}
                        <ChatHeader
                            selectedConversation={selectedConversation}
                            showDetail={showDetail}
                            setShowDetail={setShowDetail}
                        />
                        {/* Nội dung tin nhắn */}
                        <ChatContent
                            selectedMessages={selectedConversation.messages}
                            selectedUser={selectedConversation.user}
                        />
                        {/* Ô nhập tin nhắn */}
                        <div className={styles.inputWrapper}>
                            <ChatInputText onSendMessage={handleSendMessage} />
                        </div>
                    </div>

                    {/* Hiển thị panel chi tiết nhóm hoặc người dùng */}
                    {showDetail && (
                        <div className={styles.detailArea}>
                            {selectedConversation.isGroup
                                ? <GroupDetail
                                    selectedUsers={selectedConversation.users}
                                    onDeleteChat={handleDeleteChat}
                                />
                                : <UserDetail
                                    selectedConversation={selectedConversation}
                                    selectedUser={selectedConversation.user}
                                    onDeleteChat={handleDeleteChat}
                                />}
                        </div>
                    )}
                </>
            ) : (
                // Trường hợp chưa chọn cuộc trò chuyện
                <div className={styles['chat-window__default']}>
                    {/* Icon tròn to */}
                    <svg aria-label="" className="x1lliihq x1n2onr6 xyb1xck" fill="currentColor" height="96" role="img" viewBox="0 0 96 96" width="96"><title></title><path d="M48 0C21.532 0 0 21.533 0 48s21.532 48 48 48 48-21.532 48-48S74.468 0 48 0Zm0 94C22.636 94 2 73.364 2 48S22.636 2 48 2s46 20.636 46 46-20.636 46-46 46Zm12.227-53.284-7.257 5.507c-.49.37-1.166.375-1.661.005l-5.373-4.031a3.453 3.453 0 0 0-4.989.921l-6.756 10.718c-.653 1.027.615 2.189 1.582 1.453l7.257-5.507a1.382 1.382 0 0 1 1.661-.005l5.373 4.031a3.453 3.453 0 0 0 4.989-.92l6.756-10.719c.653-1.027-.615-2.189-1.582-1.453ZM48 25c-12.958 0-23 9.492-23 22.31 0 6.706 2.749 12.5 7.224 16.503.375.338.602.806.62 1.31l.125 4.091a1.845 1.845 0 0 0 2.582 1.629l4.563-2.013a1.844 1.844 0 0 1 1.227-.093c2.096.579 4.331.884 6.659.884 12.958 0 23-9.491 23-22.31S60.958 25 48 25Zm0 42.621c-2.114 0-4.175-.273-6.133-.813a3.834 3.834 0 0 0-2.56.192l-4.346 1.917-.118-3.867a3.833 3.833 0 0 0-1.286-2.727C29.33 58.54 27 53.209 27 47.31 27 35.73 36.028 27 48 27s21 8.73 21 20.31-9.028 20.31-21 20.31Z"></path></svg>
                    <p className={styles['chat-window__title']}>Your messages</p>
                    <p className={styles['chat-window__desc']}>Send a message to start a chat.</p>
                    <button onClick={handleSendNewMessages}>Send message</button>
                </div>
            )}

            {/* Popup gửi tin nhắn mới */}
            {showPopup && (
                <div className={styles["overlay"]}>
                    <ComposePopup setShowPopup={setShowPopup} variant="centered" onClose={handleClose} />
                </div>
            )}
        </div>
    );
};

// Kiểm tra kiểu props
ChatWindow.propTypes = {
    setConversations: PropTypes.func.isRequired,
    isModalOpenNote: PropTypes.bool.isRequired,
    setIsModalOpenNote: PropTypes.func.isRequired,
    note: PropTypes.object.isRequired,
    noteRef: PropTypes.object.isRequired,
    charCount: PropTypes.number.isRequired,
    user: PropTypes.object.isRequired,
    handleNoteInput: PropTypes.func.isRequired,
    selectedConversation: PropTypes.object,
    setSelectedConversation: PropTypes.func.isRequired,
};

export default ChatWindow;
