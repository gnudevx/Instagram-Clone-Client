import React, { useRef, useState } from 'react';
import IconEmoji from './IconEmoji';
import styles from './SvgIconEmoji.module.css';
import PropTypes from 'prop-types';
// import Tippy from '@tippyjs/react/headless';
import 'tippy.js/dist/tippy.css';

export default function SvgIconEmoji({ onEmojiSelect, size = 24, onToggle, isMe = true }) {
    const [position, setPosition] = useState("bottom");
    const [align, setAlign] = useState("right");
    const emojiWrapperRef = useRef();
    const emojiRef = useRef(null);
    const [showEmoji, setShowEmoji] = useState(false);

    const handleToggleEmoji = () => {
        if (emojiRef.current) {
            const rect = emojiRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            if (viewportHeight - rect.bottom < 300) {
                setPosition("top");
            } else {
                setPosition("bottom");
            }
            setAlign(isMe ? "left" : "right");
        }
        setShowEmoji(true);
        onToggle?.(true);
    };

    return (
        <div ref={emojiWrapperRef} style={{ position: "relative" }}>
            <span
                className={`${styles["input-icon-left"]} ${styles["emoji-icon"]}`}
            >
                <svg
                    ref={emojiRef}
                    onClick={handleToggleEmoji}
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Choose an emoji"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    width={size}
                    height={size}
                >
                    <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z" />
                </svg>
            </span>
            {showEmoji && (
                <div style={{ position: "absolute", zIndex: 99999 }}>
                    <IconEmoji
                        position={position}
                        align={align}
                        emojiWrapperRef={emojiWrapperRef}
                        onSelectEmoji={(emoji) => {
                            onEmojiSelect?.(emoji);
                        }}
                        onClickOutside={() => {
                            setShowEmoji(false);
                            onToggle?.(false);
                        }}
                        showEmoji={showEmoji}
                    />
                </div>
            )}
        </div>
    );
}

SvgIconEmoji.propTypes = {
    onEmojiSelect: PropTypes.func,
    size: PropTypes.number.isRequired,
    onToggle: PropTypes.func,
    isMe: PropTypes.bool.isRequired
};
