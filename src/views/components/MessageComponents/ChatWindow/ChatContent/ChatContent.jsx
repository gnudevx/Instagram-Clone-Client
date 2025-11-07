import React, { useState, useEffect, useRef } from 'react';
import styles from './ChatContent.module.css';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { AiOutlineMore } from "react-icons/ai";
import { BiReply } from "react-icons/bi";
import SvgIconEmoji from '@/views/components/IconEmoji/SvgIconEmoji';

export default function ChatContent({ selectedMessages, selectedUser }) {
    const [emojiReactions, setEmojiReactions] = useState({});
    const [activeEmojiRowIndex, setActiveEmojiRowIndex] = useState(null);
    const messagesContainerRef = useRef(null);
    const handleReply = (msg) => {
        console.log(`Replying to message: ${msg.text}`);
    };
    useEffect(() => {
        const el = messagesContainerRef.current;
        if (el) {
            el.scrollTop = el.scrollHeight;
        }
    }, [selectedMessages, selectedUser]);

    const handleEmojiSelect = (emoji, index) => {
        setEmojiReactions((prev) => ({
            ...prev,
            [index]: emoji
        }));
        setActiveEmojiRowIndex(null);
    };

    useEffect(() => {
        setEmojiReactions({});
        setActiveEmojiRowIndex(null);
    }, [selectedUser]);
    const lastMyMsgIndex = [...selectedMessages]
        .map((m, i) => (m.from === "me" ? i : null))
        .filter(i => i !== null)
        .pop();

    return (
        <div className={styles["chat-window__messages"]} ref={messagesContainerRef}>
            {selectedMessages.map((msg, index) => {
                const isMe = msg.from === "me";
                const emojiReacted = emojiReactions[index];
                return (
                    <div
                        key={index}
                        className={clsx(styles["chat-message-row"], {
                            [styles["me"]]: isMe,
                            [styles["them"]]: !isMe,
                        })}
                    >
                        {!isMe && (
                            <img
                                src={selectedUser.avatar}
                                alt="Avatar"
                                className={styles["chat-avatar"]}
                            />
                        )}
                        <div className={styles["chat-message-wrapper"]}>
                            <div
                                className={clsx(
                                    styles["chat-bubble"],
                                    styles[isMe ? "me" : "them"],
                                    (msg.type === "sticker" || msg.type === "emoji") && styles["noBackground"]
                                )}
                            >
                                {msg.replyTo && (
                                    <div className={styles["chat-reply"]}>
                                        <span>You replied to {selectedUser.name}</span>
                                        <p>{msg.replyTo}</p>
                                    </div>
                                )}

                                <div className={styles["chat-text-wrapper"]}>
                                    {msg.type === "sticker" ? (
                                        <img
                                            src={msg.text}
                                            alt="sticker"
                                            style={{ width: 72, height: 72, objectFit: "contain" }}
                                        />
                                    ) : (
                                        msg.text
                                    )}
                                    {emojiReacted && (
                                        <div className={styles["message-reaction"]}>
                                            {emojiReacted}
                                        </div>
                                    )}
                                </div>

                                <div className={clsx(
                                    styles["chat-actions"],
                                    styles[isMe ? "left-actions" : "right-actions"],
                                    {
                                        [styles["always-show"]]: activeEmojiRowIndex === index
                                    }
                                )}>
                                    {isMe ? (
                                        <>
                                            <AiOutlineMore size={20} />
                                            <BiReply onClick={() => handleReply(msg)} size={20} />
                                            <SvgIconEmoji
                                                onEmojiSelect={(emoji) => handleEmojiSelect(emoji, index)}
                                                onToggle={(isOpen) => {
                                                    setActiveEmojiRowIndex(isOpen ? index : null);
                                                }}
                                                size={18}
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <SvgIconEmoji
                                                onEmojiSelect={(emoji) => handleEmojiSelect(emoji, index)}
                                                onToggle={(isOpen) => {
                                                    setActiveEmojiRowIndex(isOpen ? index : null);
                                                }}
                                                size={18}
                                                isMe={isMe}
                                            />
                                            <BiReply onClick={() => handleReply(msg)} size={20} />
                                            <AiOutlineMore size={20} />
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
            {selectedMessages[lastMyMsgIndex]?.seen && (
                <div className={styles["message-seen"]}>Đã xem</div>
            )}
        </div>
    );
}

ChatContent.propTypes = {
    selectedUser: PropTypes.object.isRequired,
    selectedMessages: PropTypes.array.isRequired,
};
