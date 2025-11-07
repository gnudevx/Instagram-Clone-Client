import React from 'react';
import styles from './NotificationPage.module.css';
import SearchLayout from '@/views/layouts/SearchLayout/SearchLayout';
import NotificationItem from '@/views/components/Notification/NotificationItem/NotificationItem';
import EmptyState from '@/views/components/EmptyState/EmptyState';
import { useNotificationViewModel } from '@/viewmodels/useNotificationViewModel';
import { SuggestedForYou } from '@/views/components/Rightbar/Rightbar';

// Component SVG hiển thị icon empty.
const ActivitySVG = () => (
  <svg
    aria-label="Activity On Your Posts"
    fill="currentColor"
    height="62"
    role="img"
    viewBox="0 0 96 96"
    width="62"
  >
    <title>Activity On Your Posts</title>
    <circle
      cx="48"
      cy="48"
      fill="none"
      r="47"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    ></circle>
    <path
      d="M48 34.4A13.185 13.185 0 0 0 37.473 29a12.717 12.717 0 0 0-6.72 1.939c-6.46 3.995-8.669 12.844-4.942 19.766 3.037 5.642 16.115 15.6 20.813 19.07a2.312 2.312 0 0 0 2.75 0c4.7-3.47 17.778-13.428 20.815-19.07 3.728-6.922 1.517-15.771-4.943-19.766A12.704 12.704 0 0 0 58.527 29 13.193 13.193 0 0 0 48 34.4Z"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    ></path>
  </svg>
);

// Component NotificationPage: Trang hiển thị các thông báo hoạt động của người dùng.
const NotificationPage = () => {
  // Sử dụng ViewModel để lấy dữ liệu thông báo đã nhóm và trạng thái rỗng.
  const { groupedNotifications, isEmpty } = useNotificationViewModel();

  return (
    // Sử dụng SearchLayout làm bố cục chính cho trang.
    <SearchLayout>
      {/* <div className={styles.notifications}> */}
      {/* Phần header của trang thông báo */}
      <div className={styles.notifications__header}>
        <h2 className={styles.notifications__title}>Notifications</h2>
      </div>

      {/* Container chính của nội dung thông báo và phần gợi ý. */}
      <div className={styles.notifications__container}>
        {/* Phần hiển thị nội dung thông báo. */}
        <div className={styles.notifications__content}>
          {/* Kiểm tra nếu không có thông báo, hiển thị EmptyState. */}
          {isEmpty ? (
            <EmptyState
              icon={ActivitySVG}
              heading="Activity On Your Posts"
              description="When someone likes or comments on one of your posts, you'll see it here."
              headingStyle={{ fontSize: '14px', fontWeight: 'normal' }}
            />
          ) : (
            // Nếu có thông báo, duyệt qua các nhóm thông báo và hiển thị.
            Object.entries(groupedNotifications).map(([section, items]) => (
              <div key={section} className={styles.notifications__section}>
                <h3 className={styles.notifications__sectionTitle}>{section}</h3>
                {items.map((item) => (
                  // Hiển thị từng thông báo sử dụng NotificationItem.
                  <NotificationItem
                    key={item.id}
                    avatars={item.avatars}
                    content={item.content}
                    time={item.time}
                    showButton={item.showButton}
                    buttonText={item.buttonText}
                  />
                ))}
              </div>
            ))
          )}
        </div>
        {/* Hiển thị phần "Suggested For You" bên cạnh thông báo. */}
        <SuggestedForYou />
      </div>
      {/* </div> */}
    </SearchLayout>
  );
};

export default NotificationPage;
