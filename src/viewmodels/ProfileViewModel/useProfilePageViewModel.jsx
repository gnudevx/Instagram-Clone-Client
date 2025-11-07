import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import profilePlaceholder from './../../assets/image_login.webp';
import { defaultNote } from './../../models/Profile/NoteModel';
import userService from '@/services/userService';

// Hook ViewModel quản lý logic trang hồ sơ người dùng.
export const useProfilePageViewModel = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenNote, setIsModalOpenNote] = useState(false);
  const [note, setNote] = useState(defaultNote);
  const [charCount, setCharCount] = useState(null);
  const [user, setUsers] = useState(null);
  const [storyHighlightData, setStoryHighlightData] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const noteRef = useRef(null);

  // Dữ liệu người dùng giả định.
  // Ví dụ trong một component React hoặc một hàm bất đồng bộ
  useEffect(() => {
  const fetchUser = async () => {
    try {
      const response = await userService.getMe();
      console.log("User:", response);
      setUsers(response);
    } catch (error) {
      console.error("Lỗi khi lấy thông tin user:", error);
    } finally {
      setLoading(false);
    }
    try {
      const response = await userService.getStories();
      console.log("Stories", response.stories);
      setStoryHighlightData(response.stories);
    } catch (error) {
      console.error("Lỗi khi lấy thông tin Stories:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchUser();
}, []);
  // const user = {
  //   username: users?.username || 'Chưa cập nhật',
  //   fullname: users?.fullname || 'Chưa cập nhật',
  //   avatarUrl: profilePlaceholder,
  //   postsCount: 0,
  //   followersCount: 4,
  //   followingCount: 3,
  //   bio: 'chưa có gì',
  //   hasStory: 1,
  //   newViewer: 1,
  //   posts: [
  //     { id: 'p1', imageUrl: profilePlaceholder, caption: 'My first post!' },
  //     { id: 'p2', imageUrl: profilePlaceholder, caption: 'Learning React.' },
  //     { id: 'p3', imageUrl: profilePlaceholder, caption: 'Hello world.' },
  //     { id: 'p4', imageUrl: profilePlaceholder, caption: 'My first post!' },
  //     { id: 'p5', imageUrl: profilePlaceholder, caption: 'Learning React.' },
  //     { id: 'p6', imageUrl: profilePlaceholder, caption: 'Hello world.' },
  //     { id: 'p7', imageUrl: profilePlaceholder, caption: 'My first post!' },
  //     { id: 'p8', imageUrl: profilePlaceholder, caption: 'Learning React.' },
  //     // ... thêm nhiều bài viết khác nếu cần
  //   ],
  //   savedPosts: [
  //     // 2 bài viết đã lưu
  //     { id: 's1', imageUrl: profilePlaceholder, caption: 'Saved memory 1.' },
  //     { id: 's2', imageUrl: profilePlaceholder, caption: 'Saved memory 2.' },
  //   ],
  //   taggedPosts: [
  //     // 4 bài viết được tag
  //     { id: 't1', imageUrl: profilePlaceholder, caption: 'Tagged in a photo!' },
  //     { id: 't2', imageUrl: profilePlaceholder, caption: 'Great time!' },
  //     { id: 't3', imageUrl: profilePlaceholder, caption: 'Fun moments.' },
  //     { id: 't4', imageUrl: profilePlaceholder, caption: 'Another tag.' },
  //   ],
  // };

  // Dữ liệu highlight story giả định.
  // const storyHighlightData = [
  //   { imageUrl: profilePlaceholder, caption: '🥰', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: 'củi cắp', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🍦', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🍭', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🎁', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🔍', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🍭', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🎁', hasGradientBorder: 0 },
  //   { imageUrl: profilePlaceholder, caption: '🔍', hasGradientBorder: 0 },
  // ];

  // Xử lý khi nhấp vào nút "Thêm tùy chọn".
  const handleMoreOptionsClick = () => {
    console.log('Nút Tùy chọn đã được click!');
    setIsModalOpen(true);
  };

  // Xử lý khi nhấp vào một mục tùy chọn.
  const handleMoreOptionItemClick = (option) => {
    if (option.isCancel) return setIsModalOpen(false);
    console.log('Clicked:', option.label);
  };

  // Xử lý khi nhấp vào nút "Chỉnh sửa hồ sơ".
  const handleProfileClick = (event) => {
    event.preventDefault();
    console.log('Nút Chỉnh sửa hồ sơ đã được click!');
    navigate('/accounts/edit');
  };

  // Xử lý nhập liệu vào ô ghi chú và giới hạn ký tự.
  const handleNoteInput = () => {
    if (
      noteRef.current &&
      noteRef.current.innerText.trim() === '' &&
      noteRef.current.innerHTML
        .replace(/<br\s*\/?>/gi, '')
        .replace(/&nbsp;/g, '')
        .trim() === ''
    ) {
      noteRef.current.innerHTML = '';
    }
    let text = noteRef.current?.innerText || '';
    if (text.length > 60) {
      text = text.slice(0, 60);
      noteRef.current.innerText = text;
      placeCaretAtEnd(noteRef.current);
    }
    if (text.length >= 55) {
      setCharCount(`${text.length}/60`);
    } else {
      setCharCount(null);
    }
    if (text !== note.content) {
      setNote({ content: text });
    }
  };

  // Di chuyển con trỏ về cuối phần tử chỉnh sửa được.
  const placeCaretAtEnd = (el) => {
    if (!el) return;
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  };

  // Xử lý đóng modal ghi chú và reset trạng thái.
  const handleCloseNoteModal = () => {
    noteRef.current.textContent = '';
    setNote(defaultNote);
    setCharCount(null);
    setIsModalOpenNote(false);
  };

  // Xử lý khi nhấp vào "Xem kho lưu trữ".
  const handleViewArchiveClick = () => {
    navigate('/archive/stories/');
  };

  // Trả về các state và hàm để sử dụng trong component.
  return {
    isModalOpen,
    isModalOpenNote,
    setIsModalOpenNote,
    user,
    loading,
    storyHighlightData,
    handleMoreOptionsClick,
    handleMoreOptionItemClick,
    handleProfileClick,
    handleViewArchiveClick,
    note,
    charCount,
    noteRef,
    handleNoteInput,
    handleCloseNoteModal,
  };
};
