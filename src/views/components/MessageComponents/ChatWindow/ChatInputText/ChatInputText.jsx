import React, { useState, useEffect, useRef } from "react";
import styles from "./ChatInputText.module.css";
import { FiMic } from "react-icons/fi";
import { GrImage } from "react-icons/gr";
import { LuSticker } from "react-icons/lu";
import { AiOutlineHeart } from "react-icons/ai";
import TextareaAutosize from "react-textarea-autosize";
import PropTypes from "prop-types";
import TickerPicker from "@/views/components/StickerPicker/StickerPicker.jsx";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";
import SvgIconEmoji from "@/views/components/IconEmoji/SvgIconEmoji";
import Image from "./../../../../../assets/images/select-image.jpg";
export default function ChatInputText({ onSendMessage }) {
    const [text, setText] = useState("");
    const [selectedImages, setSelectedImages] = useState([]);
    const [showStickers, setShowStickers] = useState(false);
    const [height, setHeight] = useState(0);

    const inputFileRef = useRef(null);
    const stickerWrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (stickerWrapperRef.current && !stickerWrapperRef.current.contains(event.target)) {
                setShowStickers(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const getSizeClass = () => {
        if (height <= 40) return "small";
        if (height <= 80) return "medium";
        return "large";
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        const imageUrls = files
            .filter((file) => file.type.startsWith("image/"))
            .map((file) => ({
                url: URL.createObjectURL(file),
                name: file.name
            }));
        setSelectedImages((prev) => [...prev, ...imageUrls]);
        e.target.value = null; // cho phép chọn lại cùng ảnh
    };

    const removeImage = (index) => {
        setSelectedImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSendMessage = (content, type) => {
        if (!content && selectedImages.length === 0) return;
        if (selectedImages.length > 0) {
            selectedImages.forEach(img => onSendMessage(img.url, "image"));
            setSelectedImages([]);
        }
        if (content?.trim()) {
            onSendMessage(content, type);
            setText("");
        }
    };

    return (
        <div className={styles["message-input-wrapper"]}>
            <div className={`${styles["message-input-container"]} ${styles[getSizeClass()]}`}>
                <input
                    type="file"
                    accept="image/*"
                    ref={inputFileRef}
                    style={{ display: "none" }}
                    multiple
                    onChange={handleFileChange}
                />
                {/* Nếu có ảnh thì hiển thị ở trên, vẫn trong container */}
                <div className={styles["leftColumn"]}>
                    {selectedImages.length > 0 && (
                        <div className={styles["previewContainer"]}>
                            <div
                                className={styles.previewItem}
                                onClick={() => inputFileRef.current.click()}
                                style={{ cursor: "pointer" }}
                            >
                                <img
                                    src={Image} // icon hoặc hình bạn muốn
                                    alt="Thêm ảnh"
                                    style={{
                                        objectFit: "contain",
                                        background: "#f5f5f5",
                                        padding: "10px"
                                    }}
                                />
                            </div>

                            {/* Danh sách ảnh đã chọn */}
                            {selectedImages.map((img, index) => (
                                <div key={index} className={styles.previewItem}>
                                    <img src={img.url} alt={img.name} />
                                    <button onClick={() => removeImage(index)}>×</button>
                                </div>
                            ))}
                        </div>
                    )}

                </div>
                <div className={styles.inputRow}>
                    <div className={styles["emoji-icon"]}>
                        <SvgIconEmoji onEmojiSelect={(emoji) => setText((prev) => prev + emoji)} />
                    </div>
                    <TextareaAutosize
                        className={styles["compose-input"]}
                        placeholder="Message..."
                        value={text}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage(text, "message");
                            }
                        }}
                        onChange={(e) => setText(e.target.value)}
                        onHeightChange={(h) => setHeight(h)}
                        style={{ resize: "none", border: "none", width: "100%" }}
                        maxRows={6}
                    />
                    {(text.trim() === "" && selectedImages.length === 0) ? (
                        <div className={styles["input-icon-right"]}>
                            <FiMic size={18} />
                            <GrImage size={18} onClick={() => inputFileRef.current.click()} style={{ cursor: "pointer" }} />
                            <Tippy
                                interactive
                                appendTo={document.body}
                                visible={showStickers}
                                placement="top-start"
                                content={<TickerPicker onSelect={(url) => handleSendMessage(url, "sticker")} />}
                            >
                                <LuSticker onClick={() => setShowStickers(v => !v)} size={20} />
                            </Tippy>
                            <AiOutlineHeart size={19} onClick={() => handleSendMessage("❤️", "emoji")} />
                        </div>
                    ) : (
                        <button
                            onClick={() => handleSendMessage(text, "message")}
                            className={styles["send-text"]}
                        >
                            Send
                        </button>
                    )}
                </div>
            </div>

        </div>
    );
}

ChatInputText.propTypes = {
    handleSendMessage: PropTypes.func.isRequired,
    text: PropTypes.string.isRequired,
    onSendMessage: PropTypes.func.isRequired, // Hàm gửi tin nhắn từ ChatWindow
}