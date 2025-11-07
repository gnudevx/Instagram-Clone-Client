import React from 'react';
import LayoutWithLeftbar from '@/views/layouts/HomeLayout/HomeLayout';
import styles from './ExplorePage.module.css';
// import profilePlaceholder from './../../../assets/images/testimg.jpg';
import PostCommentModal from './../../components/Comments/PostCommentModal';
import useExplorePageViewModel from '@/viewmodels/useExplorePageViewModel';
// import useInfiniteScroll from '@/hooks/useInfiniteScroll';
// import PostContent from '@/views/components/Post/PostContent/PostContent';
import layout1 from '@/assets/images/layout1.png';
import layout2 from '@/assets/images/layout2.png';

import { FaComment, FaHeart } from 'react-icons/fa';
import Footer from '@/views/components/Footer/Footer';
import MessageWidget from '../MessageWidget/MessageWidget';

// const posts = [
//   {
//     id: 1,
//     username: 'Phan Lê Chí Khanh',
//     avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
//     time: '1 ngày',
//     media: [
//       { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
//     ],
//     likes: 122,
//     caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
//     author: 'mayanhcusaigon.90s',
//     commentsCount: 15,
//     comments: [],
//   },
//   {
//     id: 2,
//     username: 'Linh Le',
//     avatar:
//       'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
//     time: '3 giờ',
//     media: [
//       {
//         type: 'image',
//         url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
//       },
//     ],
//     likes: 89,
//     caption: 'Trời đẹp quá ☁️',
//     author: 'linhle.journey',
//     commentsCount: 8,
//     comments: [],
//   },
//   {
//     id: 3,
//     username: 'Phan Lê Chí Khanh',
//     avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
//     time: '1 ngày',
//     media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
//     likes: 122,
//     caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
//     author: 'mayanhcusaigon.90s',
//     commentsCount: 15,
//     comments: [],
//   },
//   {
//     id: 4,
//     username: 'Linh Le',
//     avatar:
//       'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
//     time: '3 giờ',
//     media: [
//       {
//         type: 'image',
//         url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
//       },
//       { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
//     ],
//     likes: 89,
//     caption: 'Trời đẹp quá ☁️',
//     author: 'linhle.journey',
//     commentsCount: 8,
//     comments: [],
//   },
//   {
//     id: 5,
//     username: 'Phan Lê Chí Khanh',
//     avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
//     time: '1 ngày',
//     media: [
//       { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
//     ],
//     likes: 122,
//     caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
//     author: 'mayanhcusaigon.90s',
//     commentsCount: 15,
//     comments: [],
//   },
// ];
const posts = [
  {
    id: 1,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 2,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 3,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 4,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 5,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 6,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 7,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 8,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 9,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 10,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 11,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 12,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 13,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 14,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 15,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 16,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 17,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 18,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 19,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 20,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 21,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 22,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 23,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 24,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 25,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 26,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 27,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 28,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 29,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 30,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 31,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 32,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 33,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 34,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 35,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 36,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 37,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [
      { type: 'image', url: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg' },
    ],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 38,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
  {
    id: 39,
    username: 'Phan Lê Chí Khanh',
    avatar: 'https://i.kym-cdn.com/entries/icons/original/000/043/938/cover3.jpg',
    time: '1 ngày',
    media: [{ type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' }],
    likes: 122,
    caption: '🌷 Bữa nay Tiệm có... (rút gọn)',
    author: 'mayanhcusaigon.90s',
    commentsCount: 15,
    comments: [],
  },
  {
    id: 40,
    username: 'Linh Le',
    avatar:
      'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
    time: '3 giờ',
    media: [
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1542327897-d73f4005b533?auto=format&fit=crop&w=800&q=60',
      },
      { type: 'video', url: 'https://cdn.pixabay.com/video/2025/03/23/266987_large.mp4' },
    ],
    likes: 89,
    caption: 'Trời đẹp quá ☁️',
    author: 'linhle.journey',
    commentsCount: 8,
    comments: [],
  },
];
// Component renderMedia: Hiển thị media (video hoặc hình ảnh) dựa trên dữ liệu đầu vào.
const renderMedia = (media, styles) => {
  // Nếu không có media, không hiển thị gì cả.
  if (!media || media.length === 0) return null;

  // Trường hợp chỉ có một video
  if (media.length === 1 && media[0].type === 'video') {
    return (
      <div className={styles.explore__image}>
        {/* Thẻ video, tự động phát và lặp lại */}
        <video src={media[0].url} muted loop className={styles.explore__image} />
        {/* Icon Reel để báo hiệu đây là video */}
        <div className={styles.explore__videoIcon}>
          <svg
            aria-label="Reel"
            fill="currentColor"
            height="24"
            role="img"
            viewBox="0 0 24 24"
            width="24"
          >
            <title>Reel</title>
            <path d="M22.942 7.464c-.062-1.36-.306-2.143-.511-2.671a5.366 5.366 0 0 0-1.272-1.952 5.364 5.364 0 0 0-1.951-1.27c-.53-.207-1.312-.45-2.673-.513-1.2-.054-1.557-.066-4.535-.066s-3.336.012-4.536.066c-1.36.062-2.143.306-2.672.511-.769.3-1.371.692-1.951 1.272s-.973 1.182-1.27 1.951c-.207.53-.45 1.312-.513 2.673C1.004 8.665.992 9.022.992 12s.012 3.336.066 4.536c.062 1.36.306 2.143.511 2.671.298.77.69 1.373 1.272 1.952.58.581 1.182.974 1.951 1.27.53.207 1.311.45 2.673.513 1.199.054 1.557.066 4.535.066s3.336-.012 4.536-.066c1.36-.062 2.143-.306 2.671-.511a5.368 5.368 0 0 0 1.953-1.273c.58-.58.972-1.181 1.27-1.95.206-.53.45-1.312.512-2.673.054-1.2.066-1.557.066-4.535s-.012-3.336-.066-4.536Zm-7.085 6.055-5.25 3c-1.167.667-2.619-.175-2.619-1.519V9c0-1.344 1.452-2.186 2.619-1.52l5.25 3c1.175.672 1.175 2.368 0 3.04Z" />
          </svg>
        </div>
      </div>
    );
  }

  // Trường hợp chỉ có một hình ảnh
  if (media.length === 1 && media[0].type === 'image') {
    return <img src={media[0].url} alt="" className={styles.explore__image} loading="lazy" />;
  }

  // Trường hợp có nhiều hình ảnh (carousel)
  return (
    <>
      {/* Hiển thị hình ảnh đầu tiên trong album */}
      <img src={media[0].url} alt="" className={styles.explore__image} loading="lazy" />
      {/* Icon Carousel để báo hiệu đây là album */}
      <div className={styles.explore__albumIcon}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Carousel"
          role="img"
          viewBox="0 0 48 48"
          width="24"
          height="24"
          fill="currentColor"
        >
          <title>Carousel</title>
          <path d="M34.8 29.7V11c0-2.9-2.3-5.2-5.2-5.2H11c-2.9 0-5.2 2.3-5.2 5.2v18.7c0 2.9 2.3 5.2 5.2 5.2h18.7c2.8-.1 5.1-2.4 5.1-5.2zM39.2 15v16.1c0 4.5-3.7 8.2-8.2 8.2H14.9c-.6 0-.9.7-.5 1.1 1 1.1 2.4 1.8 4.1 1.8h13.4c5.7 0 10.3-4.6 10.3-10.3V18.5c0-1.6-.7-3.1-1.8-4.1-.5-.4-1.2 0-1.2.6z" />
        </svg>
      </div>
    </>
  );
};

// Component chính ExplorePage: Hiển thị trang khám phá với lưới bài viết.
const ExplorePage = () => {
  // Lấy các state và hàm từ ViewModel để quản lý logic
  const {
    displayPosts,
    selectedPost,
    setSelectedPost,
    isHeartClicked,
    setIsHeartClicked,
    isLoading,
    loaderRef,
    layout,
    // handleSwitchLayout,
    setLayout,
  } = useExplorePageViewModel(posts);

  return (
    <LayoutWithLeftbar>
      {/* Nút để thay đổi bố cục (layout) của lưới bài viết */}
      <div className={styles.explore__button}>
        {/* Nút chọn Layout 1 */}
        <img
          src={layout1}
          alt=""
          // Class động: nếu layout === 1, thêm class 'active'
          className={layout === 1 ? styles.activeLayout : ''}
          style={{ width: '100px', height: 'auto' }}
          onClick={() => setLayout(1)}
        />

        {/* Nút chọn Layout 2 */}
        <img
          src={layout2}
          alt=""
          // Class động: nếu layout === 2, thêm class 'active'
          className={layout === 2 ? styles.activeLayout : ''}
          style={{ width: '100px', height: 'auto' }}
          onClick={() => setLayout(2)}
        />
      </div>
      <div className={styles.explore}>
        {/* Lưới hiển thị các bài viết */}
        <div className={styles.explore__grid}>
          {/* Lặp qua danh sách bài viết để hiển thị */}
          {displayPosts.map((post, index) => {
            let itemClass = styles.explore__item;

            // Logic thay đổi class CSS để tạo các kiểu layout khác nhau
            switch (layout) {
              case 1:
                if (index % 10 === 2) {
                  itemClass += ` ${styles['explore__item--tall-right']}`;
                } else if (index % 10 === 5) {
                  itemClass += ` ${styles['explore__item--tall-left']}`;
                }
                break;
              case 2:
                if (index % 6 === 0) {
                  itemClass += ` ${styles['explore__item--long1']}`;
                }
                break;
            }

            return (
              <div key={post.id} className={itemClass} onClick={() => setSelectedPost(post)}>
                {/* Hiển thị media (ảnh/video) của bài viết */}
                {renderMedia(post.media, styles)}
                {/* Lớp phủ hiển thị số lượt thích và bình luận */}
                <div className={styles.explore__overlay}>
                  <span className={styles.explore__icon}>
                    <FaHeart style={{ fill: 'white', fontSize: '20' }} /> {post.likes}
                  </span>
                  <span className={styles.explore__icon}>
                    <FaComment style={{ fill: 'white', fontSize: '20', transform: 'scaleX(-1)' }} />{' '}
                    {post.commentsCount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Div này được sử dụng để theo dõi khi người dùng cuộn đến cuối trang (dùng cho lazy loading) */}
        <div ref={loaderRef} style={{ height: '50px' }} />
        {/* Hiển thị trạng thái "Đang tải" khi đang lấy thêm dữ liệu */}
        {isLoading && <p style={{ textAlign: 'center' }}>Đang tải...</p>}
      </div>

      {/* Hiển thị modal chi tiết bài viết khi có post được chọn */}
      {selectedPost && (
        <PostCommentModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          isHeartClicked={isHeartClicked}
          setIsHeartClicked={setIsHeartClicked}
        />
      )}
      <MessageWidget/>
      <Footer/>
    </LayoutWithLeftbar>
  );
};

export default ExplorePage;
