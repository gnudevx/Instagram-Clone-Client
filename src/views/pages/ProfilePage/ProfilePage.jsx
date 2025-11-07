import React from 'react';
import styles from './ProfilePage.module.css';

import ProfileStats from '../../components/Profile/ProfileStats/ProfileStats';
import ProfileTabs from '../../components/Profile/ProfileTabs/ProfileTabs';
import StoryHighlights from '../../components/StoryHighlights/StoryHighlights';
import CenteredModal from './../../components/CenteredModal/CenteredModal';
import ProfileAvatar from '@/views/components/Profile/ProfileAvatar/ProfileAvatar';
import ProfileNoteModal from '@/views/components/Profile/ProfileNoteModal/ProfileNoteModal';
import MoreOptionItem from '@/views/components/Profile/MoreOptionItem/MoreOptionItem';

import { ProfileLayout } from '@/views/layouts/ProfileLayout/ProfileLayout';

import { useProfilePageViewModel } from './../../../viewmodels/ProfileViewModel/useProfilePageViewModel';

import { MORE_OPTIONS } from '@/constants/profileConstants';
import MessageWidget from '../MessageWidget/MessageWidget';

/**
 * @component ProfilePage
 * @description
 * Trang hồ sơ người dùng gồm: avatar, thông tin cá nhân, thống kê, story highlights,
 * các tab (bài viết, đã lưu, được gắn thẻ), và modal thao tác nâng cao.
 *
 * ViewModel quản lý toàn bộ logic:
 * - isModalOpen: kiểm soát modal More Option
 * - isModalOpenNote: kiểm soát modal ghi chú (Note)
 * - setIsModalOpenNote: bật/tắt modal Note
 * - user: thông tin người dùng (fullname, username, bio, stats, posts...)
 * - storyHighlightData: danh sách story highlights
 * - note, charCount, noteRef: liên quan đến modal Note
 * - handleMoreOptionsClick: xử lý khi click nút 3 chấm
 * - handleMoreOptionItemClick: xử lý khi chọn một option
 * - handleProfileClick: click "Edit Profile"
 * - handleViewArchiveClick: click "View archive"
 * - handleNoteInput, handleCloseNoteModal: xử lý input ghi chú
 */
const ProfilePage = () => {
  const {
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
  } = useProfilePageViewModel();
  if (loading) {
    return <p>Đang tải...</p>;
  }

  if (!user) {
    return <p>Không tìm thấy người dùng</p>;
  }
  return (
    <ProfileLayout>
      {/* Phần header hồ sơ người dùng */}
      <div className={styles.profileHeader}>
        {/* Avatar và nút mở modal ghi chú */}
        <ProfileAvatar user={user} onOpenNoteModal={() => setIsModalOpenNote(true)} />

        {/* Modal ghi chú cá nhân */}
        <ProfileNoteModal
          isOpen={isModalOpenNote}
          user={user}
          note={note}
          noteRef={noteRef}
          charCount={charCount}
          handleClose={handleCloseNoteModal}
          handleNoteInput={handleNoteInput}
        />

        {/* Thông tin cá nhân: tên, nút thao tác, bio */}
        <div className={styles.profileHeader__info}>
          <div className={styles.profileHeader__topRow}>
            <h2 className={styles.profileHeader__username}>{user.username}</h2>
            <button className={styles.profileHeader__button} onClick={handleProfileClick}>
              Edit profile
            </button>
            <button className={styles.profileHeader__button} onClick={handleViewArchiveClick}>
              View archive
            </button>
            <button className={styles.profileHeader__moreBtn} onClick={handleMoreOptionsClick}>
              {/* Icon 3 chấm */}
              <svg
                aria-label="Options"
                className="x1lliihq x1n2onr6 x5n08af"
                fill="currentColor"
                height="24"
                role="img"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Options</title>
                <circle
                  cx="12"
                  cy="12"
                  fill="none"
                  r="8.635"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  d="M14.232 3.656a1.269 1.269 0 0 1-.796-.66L12.93 2h-1.86l-.505.996a1.269 1.269 0 0 1-.796.66m-.001 16.688a1.269 1.269 0 0 1 .796.66l.505.996h1.862l.505-.996a1.269 1.269 0 0 1 .796-.66M3.656 9.768a1.269 1.269 0 0 1-.66.796L2 11.07v1.862l.996.505a1.269 1.269 0 0 1 .66.796m16.688-.001a1.269 1.269 0 0 1 .660-.796L22 12.93v-1.86l-.996-.505a1.269 1.269 0 0 1-.660-.796M7.678 4.522a1.269 1.269 0 0 1-1.03.096l-1.060-.348L4.270 5.587l.348 1.062a1.269 1.269 0 0 1-.096 1.030m11.800 11.799a1.269 1.269 0 0 1 1.030-.096l1.060.348 1.318-1.317-.348-1.062a1.269 1.269 0 0 1 .096-1.030m-14.956.001a1.269 1.269 0 0 1 .096 1.030l-.348 1.060 1.317 1.318 1.062-.348a1.269 1.269 0 0 1 1.030.096m11.799-11.800a1.269 1.269 0 0 1-.096-1.030l.348-1.060-1.317-1.318-1.062.348a1.269 1.269 0 0 1-1.030-.096"
                  fill="none"
                  stroke="currentColor"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>

          {/* Thống kê: bài viết, follower, following */}
          <ProfileStats
            posts={user.postsCount}
            followers={user.countFollower}
            following={user.countFollowing}
          />

          {/* Phần bio người dùng */}
          <div className={styles.profileHeader__bio}>
            <h1 className={styles.profileHeader__displayName}>{user.fullname}</h1>
            <p className={styles['profileHeader__username--Small']}>@{user.username}</p>
            <p>{user.bio}</p>
          </div>
        </div>
      </div>

      {/* Danh sách Story Highlights */}
      <StoryHighlights items={storyHighlightData} />

      {/* Tabs: Bài viết | Đã lưu | Được gắn thẻ */}
      <ProfileTabs
        // userPosts={user.posts}
        // savedPosts={user.savedPosts}
        // taggedPosts={user.taggedPosts}
      />

      {/* Modal chứa các tuỳ chọn khi bấm nút 3 chấm */}
      <CenteredModal
        isOpen={isModalOpen}
        onClose={() => handleMoreOptionItemClick(MORE_OPTIONS.find((opt) => opt.isCancel))}
      >
        <div className={styles['more-options-modal']}>
          {MORE_OPTIONS.map((option, index) => (
            <MoreOptionItem
              key={index}
              label={option.label}
              isDanger={option.isDanger}
              hasTopBorder={option.hasTopBorder}
              onClick={() => handleMoreOptionItemClick(option)}
            />
          ))}
        </div>
      </CenteredModal>
      <MessageWidget />
    </ProfileLayout>
  );
};

export default ProfilePage;
