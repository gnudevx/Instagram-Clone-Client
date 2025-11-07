// ReelsPage là trang hiển thị danh sách các video Reels
// Mỗi Reels được hiển thị bằng component ReelCard

import React from 'react';
import ReelCard from 'views/components/Reels/ReelCard'; // Component con hiển thị 1 Reel
import LayoutWithLeftbar from '@/views/layouts/HomeLayout/HomeLayout'; // Layout có thanh sidebar bên trái
import styles from './ReelsPage.module.css'; // CSS module để style riêng cho ReelsPage

export default function ReelsPage() {
    // Dữ liệu mẫu (mock data) mô phỏng danh sách các video Reels
    // Trong thực tế, dữ liệu này sẽ được lấy từ API hoặc state management
    const reels = [
        {
            id: 1, // ID duy nhất để phân biệt các Reel
            username: 'meotommmmm', // Tên người đăng video
            caption: '"Như ngoại luôn" 🥲', // Chú thích video
            music: 'Âm thanh gốc - meotommmmm', // Thông tin nhạc nền hoặc âm thanh gốc
            avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg', // Ảnh đại diện người đăng
            video: 'https://www.w3schools.com/html/mov_bbb.mp4', // Đường dẫn video
            likes: 11, // Số lượt thích
            comments: 4, // Số bình luận
            shares: 2, // Số lượt chia sẻ
            bookmarks: 7, // Số lượt lưu (bookmark)
        },
        {
            id: 2,
            username: 'travel.vibes',
            caption: 'Check-in Đà Lạt chill ghê 😍',
            music: 'Chill vibes - user123',
            avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            likes: 324,
            comments: 67,
            shares: 12,
            bookmarks: 30,
        },
        {
            id: 3, // ⚠️ Nên đổi id khác để tránh trùng (trong code gốc có id lặp)
            username: 'travel.vibes',
            caption: 'Check-in Đà Lạt chill ghê 😍',
            music: 'Chill vibes - user123',
            avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            likes: 324,
            comments: 67,
            shares: 12,
            bookmarks: 30,
        },
        {
            id: 4,
            username: 'travel.vibes',
            caption: 'Check-in Đà Lạt chill ghê 😍',
            music: 'Chill vibes - user123',
            avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
            video: 'https://www.w3schools.com/html/movie.mp4',
            likes: 324,
            comments: 67,
            shares: 12,
            bookmarks: 30,
        },
        {
            id: 5,
            username: 'travel.vibes',
            caption: 'Check-in Đà Lạt chill ghê 😍',
            music: 'Chill vibes - user123',
            avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
            video: 'https://www.w3schools.com/html/movie.mp4',
            likes: 324,
            comments: 67,
            shares: 12,
            bookmarks: 30,
        },
    ];

    return (
        // Dùng layout có thanh sidebar bên trái
        <LayoutWithLeftbar>
            {/* Container chính chứa tất cả Reels */}
            <div className={styles.reelsContainer}>
                {/* Lặp qua mảng reels và hiển thị từng Reel */}
                {reels.map((reel) => (
                    // Mỗi Reel được bọc trong 1 div để dễ style riêng biệt
                    <div key={reel.id} className={styles.reelWrapper}>
                        {/* Gọi component ReelCard và truyền dữ liệu reel vào */}
                        <ReelCard reel={reel} />
                    </div>
                ))}
            </div>
        </LayoutWithLeftbar>
    );
}
