import { useEffect, useState } from 'react';
import placeholder from '@/assets/image_login.webp';
import placeholder2 from '@/assets/images/logo.jpg';
import styles from '@/views/components/Notification/NotificationItem/NotificationItem.module.css'; // 👈 import styles

// Định dạng thời gian thành "X giây/phút/giờ/ngày trước".
const formatTimeAgo = (date) => {
  const now = new Date();
  const diff = Math.floor((now - new Date(date)) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 2592000) return `${Math.floor(diff / 604800)}w ago`;
  return `${Math.floor(diff / 2592000)}mo ago`;
};

// Định dạng tên người gửi thông báo (ví dụ: "Alice", "Bob and Charlie", "Dave, Emma and 3 others").
const formatSenderUsernames = (senders) => {
  if (!senders || senders.length === 0) return null;
  const bold = (name) => <span className={styles['notification-item__username']}>{name}</span>;

  if (senders.length === 1) return bold(senders[0].username);
  if (senders.length === 2)
    return (
      <>
        {bold(senders[0].username)} and {bold(senders[1].username)}
      </>
    );

  const othersCount = senders.length - 2;
  return (
    <>
      {bold(senders[0].username)}, {bold(senders[1].username)} and {othersCount}{' '}
      {othersCount === 1 ? 'other' : 'others'}
    </>
  );
};

// Nhóm các thông báo theo khoảng thời gian (Today, Yesterday, This Week, Earlier).
const groupNotificationsByTime = (notifications) => {
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - 7);

  const groups = {
    Today: [],
    Yesterday: [],
    'This Week': [],
    Earlier: [],
  };

  notifications.forEach((notif) => {
    const created = new Date(notif.createdAt);
    if (created >= startOfToday) {
      groups.Today.push(notif);
    } else if (created >= startOfYesterday && created < startOfToday) {
      groups.Yesterday.push(notif);
    } else if (created >= startOfWeek && created < startOfYesterday) {
      groups['This Week'].push(notif);
    } else {
      groups.Earlier.push(notif);
    }
  });

  return groups;
};

// Hàm mô phỏng việc tải dữ liệu thông báo từ API.
const mockFetchNotifications = async () => {
  return [
    {
      _id: '1',
      type: 0,
      senders: [{ username: 'alice', avatar: placeholder }],
      createdAt: new Date(),
    },
    {
      _id: '2',
      type: 0,
      senders: [
        { username: 'bob', avatar: placeholder },
        { username: 'charlie', avatar: placeholder },
      ],
      createdAt: new Date(Date.now() - 1000 * 60 * 60),
    },
    {
      _id: '3',
      type: 0,
      senders: [
        { username: 'dave', avatar: placeholder },
        { username: 'emma', avatar: placeholder },
        { username: 'frank', avatar: placeholder2 },
      ],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    },
    {
      _id: '4',
      type: 1,
      senders: [{ username: 'george', avatar: placeholder }],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    },
    {
      _id: '5',
      type: 2,
      senders: [{ username: 'helen', avatar: placeholder }],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
    },
    {
      _id: '6',
      type: 0,
      senders: [
        { username: 'ivy', avatar: placeholder },
        { username: 'jack', avatar: placeholder },
        { username: 'kate', avatar: placeholder },
        { username: 'leo', avatar: placeholder2 },
        { username: 'mike', avatar: placeholder },
      ],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8),
    },
  ];
};

// Ánh xạ dữ liệu thông báo thô sang định dạng phù hợp cho component NotificationItem.
const mapNotificationToItem = (notif) => {
  const usernames = formatSenderUsernames(notif.senders || []);
  const avatars = (notif.senders || []).map((s) => s.avatar);
  let content = null;
  let showButton = false;
  let buttonText = '';

  switch (notif.type) {
    case 0: // Thích bài viết
      content = <>{usernames} liked your post.</>;
      break;
    case 1: // Bình luận bài viết
      content = <>{usernames} commented on your post.</>;
      break;
    case 2: { // Bắt đầu theo dõi
      const sender = notif.senders?.[0];
      content = (
        <>
          <span className={styles['notification-item__username']}>{sender?.username}</span> started
          following you.
        </>
      );
      showButton = true;
      buttonText = 'Follow';
      break;
    }
    case 3: // Gửi tin nhắn
      content = (
        <>
          <span className={styles['notification-item__username']}>
            {notif.senders?.[0]?.username}
          </span>{' '}
          sent you a message.
        </>
      );
      break;
    default:
      content = <>You have a new notification.</>;
  }

  return {
    id: notif._id,
    avatars,
    content,
    time: formatTimeAgo(notif.createdAt),
    showButton,
    buttonText,
    createdAt: notif.createdAt,
  };
};

// Hook ViewModel chính cho trang thông báo.
// Quản lý việc tải, xử lý và nhóm các thông báo.
export const useNotificationViewModel = () => {
  const [groupedNotifications, setGroupedNotifications] = useState({});

  // Tải thông báo khi component mount.
  useEffect(() => {
    const load = async () => {
      const rawData = await mockFetchNotifications();
      const mapped = rawData.map(mapNotificationToItem);
      const grouped = groupNotificationsByTime(mapped);
      setGroupedNotifications(grouped);
    };
    load();
  }, []); // [] đảm bảo chỉ chạy một lần khi mount

  // Kiểm tra xem có thông báo nào không.
  const isEmpty = Object.values(groupedNotifications).flat().length === 0;

  // Trả về dữ liệu thông báo đã nhóm và trạng thái rỗng.
  return { groupedNotifications, isEmpty };
};