export const handleCompositionStart = (setIsComposing) => () => {
    setIsComposing(true);
};

export const handleCompositionEnd = (setIsComposing, handleChange) => (e) => {
    setIsComposing(false);
    handleChange(e); // Gọi lại handleChange sau khi người dùng gõ xong dấu
};