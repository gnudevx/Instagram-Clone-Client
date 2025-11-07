import { useCallback, useState } from "react";

export const useStoryFooterViewModel = ({ uid, sid }) => {
  // State lưu nội dung tin nhắn mới mà user đang nhập
  const [newReply, setNewReply] = useState("");

  // State lưu danh sách các story mà user đã like
  // Mỗi phần tử là object { uid, sid }
  const [likedStories, setLikedStories] = useState([]);

  // Kiểm tra story hiện tại có đang được like hay không
  // so sánh theo uid (id của người đăng) và sid (id của story)
  const isLiked = likedStories.some((s) => s.uid === uid && s.sid === sid);

  // Hàm toggle trạng thái like/unlike
  // Sử dụng useCallback để tránh tạo lại hàm khi không cần thiết
  const onLikeToggle = useCallback(() => {
    setLikedStories((prev) => {
      // Kiểm tra story hiện tại đã được like chưa
      const alreadyLiked = prev.some((s) => s.uid === uid && s.sid === sid);
      return alreadyLiked
        // Nếu đã like thì xóa khỏi danh sách
        ? prev.filter((s) => !(s.uid === uid && s.sid === sid))
        // Nếu chưa like thì thêm vào danh sách
        : [...prev, { uid, sid }];
    });
  }, [uid, sid]);

  // Hàm gửi reply
  const onSubmit = useCallback(() => {
    if (newReply.trim() !== "") {
      // Xử lý logic gửi reply, hiện tại chỉ log ra console
      console.log("User replied:", newReply);
      // Reset input
      setNewReply("");
    }
  }, [newReply]);

  // Trả về toàn bộ state và hàm xử lý để View (StoryFooter) có thể sử dụng
  return {
    newReply,
    setNewReply,
    onSubmit,
    isLiked,
    onLikeToggle,
  };
};
