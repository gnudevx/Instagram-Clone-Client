import React, { useState } from "react";
import HomeLayout from "@/views/layouts/HomeLayout/HomeLayout";
import ConversationList from "@/views/components/MessageComponents/ConversationList/ConversationList.jsx";
import ChatWindow from "@/views/components/MessageComponents/ChatWindow/ChatWindow.jsx";
import style from "./MessagePage.module.css";
import { useProfilePageViewModel } from '../../../viewmodels/ProfileViewModel/useProfilePageViewModel';
import MessageRequests from "../../components/MessageComponents/ConversationList/MessageRequests/MessageRequests.jsx"
import data from "./../../../viewmodels/data/dataUsers.js";

/**
 * @component MessagePage
 * @description
 * Trang tin nhắn chính gồm:
 * - Danh sách hội thoại (ConversationList / MessageRequests)
 * - Cửa sổ chat (ChatWindow)
 * - Hỗ trợ tạo cuộc trò chuyện mới và xem tin nhắn yêu cầu
 * @param {Array} groupUsers - Danh sách user trong nhóm chat
 *
 * @returns {JSX.Element} Giao diện trang tin nhắn
 */

const MessagePage = () => {
    const {
        user,
        isModalOpenNote,
        setIsModalOpenNote,
        note,
        charCount,
        handleNoteInput, noteRef
    } = useProfilePageViewModel();
    // ================== State cục bộ ==================
    const [isRequest, setIsRequest] = useState(false);
    const [onBack, setOnBack] = useState(true);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [conversations, setConversations] = useState(data);
    // ================== Hàm xử lý ==================

    const handleCreateConversation = (groupUsers) => {
        const newConversation = {
            id: Date.now(),
            name: groupUsers.map(u => u.name).join(", "),
            avatar: groupUsers[0]?.avatar || "",
            users: groupUsers,
            messages: []
        };
        setSelectedConversation(newConversation);
    };
    return (
        <HomeLayout compact >
            <div className={style["main-content"]}>
                {onBack && (
                    <>
                        {/* ========== Khung danh sách hội thoại hoặc tin nhắn yêu cầu <Request>========== */}
                        <div className={style["conversation-list-wrapper"]}>
                            {isRequest ? (
                                <MessageRequests
                                    setOnBack={setOnBack}
                                    setIsRequest={setIsRequest}
                                />
                            ) : (
                                <ConversationList
                                    conversations={conversations} // tin nhắn được chọn 
                                    setConversations={setConversations}
                                    setSelectedConversation={setSelectedConversation} // cập nhật cuộc trò chuyện được chọn
                                    user={user} // thông tin người dùng hiện tại
                                    setIsModalOpenNote={setIsModalOpenNote}
                                    setIsRequest={setIsRequest} // cập nhật trạng thái yêu cầu tin nhắn
                                    onCreateConversation={handleCreateConversation} // hàm tạo cuộc trò chuyện mới cho group chat
                                />
                            )}
                        </div>
                        {/* ========== Khung chat nếu không ở chế độ "Message Requests" ========== */}
                        {!isRequest && (
                            <div className={style["chat-window-wrapper"]}>
                                <ChatWindow
                                    conversations={conversations}
                                    setConversations={setConversations}
                                    isModalOpenNote={isModalOpenNote}
                                    setIsModalOpenNote={setIsModalOpenNote}
                                    note={note}
                                    noteRef={noteRef}
                                    charCount={charCount}
                                    user={user}
                                    handleNoteInput={handleNoteInput}
                                    selectedConversation={selectedConversation}
                                    setSelectedConversation={setSelectedConversation}
                                    onCreateConversation={handleCreateConversation}
                                />
                            </div>
                        )}
                        {
                            selectedConversation && (console.log("message conv: " + selectedConversation.id))
                        }
                    </>
                )}
            </div>
        </HomeLayout>
    );
};
export default MessagePage;

