import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { IoLocationOutline } from 'react-icons/io5'; // Icon vị trí
import styles from './CreatePostFormRightPanel.module.css';
import ToggleSwitch from '@/views/components/ToggleSwitch/ToggleSwitch'; // Component nút gạt
import RightBarItem from '@/views/components/Rightbar/RightbarItem/RightbarItem'; // Component mục thanh bên phải

/**
 * Component CreatePostFormRightPanel:
 * Hiển thị bảng điều khiển bên phải của form tạo bài đăng,
 * bao gồm các trường nhập liệu cho chú thích, vị trí, cộng tác viên
 * và các tùy chọn cài đặt chia sẻ/riêng tư.
 *
 * Props:
 * @param {object} user - Đối tượng chứa thông tin người dùng hiện tại (avatarUrl, username).
 */
const CreatePostFormRightPanel = ({ user }) => {
  const MAX_CAPTION_LENGTH = 2200; // Giới hạn độ dài chú thích
  const [captionText, setCaptionText] = useState(''); // State cho nội dung chú thích
  const [isFacebookOnlyMe, setIsFacebookOnlyMe] = useState(false); // State cho tùy chọn Facebook Only me
  const [isThreadsPrivate, setIsThreadsPrivate] = useState(false); // State cho tùy chọn Threads Private
  const [location, setLocation] = useState(''); // State cho vị trí
  const [collaborators, setCollaborators] = useState(''); // State cho cộng tác viên
  const [hideLikes, setHideLikes] = useState(false); // State ẩn lượt thích
  const [turnOffComments, setTurnOffComments] = useState(false); // State tắt bình luận
  const [autoShareThreads, setAutoShareThreads] = useState(false); // State tự động chia sẻ lên Threads
  const [autoShareFacebook, setAutoShareFacebook] = useState(false); // State tự động chia sẻ lên Facebook

  return (
    // Container chính của bảng điều khiển bên phải.
    <div className={styles['create-post-form__right-panel']}>
      {/* Thông tin người dùng (avatar và username). */}
      <div className={styles['create-post-form__user-info']}>
        <img
          src={user.avatarUrl}
          alt="avatar"
          className={styles['create-post-form__user-avatar']}
        />
        <strong>{user.username}</strong>
      </div>

      {/* Vùng nhập chú thích bài đăng. */}
      <textarea
        placeholder="Write a caption..."
        rows={4}
        maxLength={MAX_CAPTION_LENGTH}
        className={styles['create-post-form__caption-textarea']}
        value={captionText}
        onChange={(e) => setCaptionText(e.target.value)}
      />

      {/* Bộ đếm ký tự cho chú thích. */}
      <div className={styles['create-post-form__char-counter']}>
        {captionText.length}/{MAX_CAPTION_LENGTH}
      </div>

      {/* Trường nhập "Add location" với icon. */}
      <div className={styles['create-post-form__input-wrapper']}>
        <input
          type="text"
          placeholder="Add location"
          className={styles['create-post-form__input-line']}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <IoLocationOutline className={styles['create-post-form__input-icon']} size={40} />
      </div>

      {/* Trường nhập "Add collaborators" với icon. */}
      <div className={styles['create-post-form__input-wrapper']}>
        <input
          type="text"
          placeholder="Add collaborators"
          className={styles['create-post-form__input-line']}
          value={collaborators}
          onChange={(e) => setCollaborators(e.target.value)}
        />
        {/* Icon "Add collaborators" (SVG). */}
        <svg
          aria-label="Add collaborators"
          className={styles['create-post-form__input-icon']}
          fill="currentColor"
          height="16"
          role="img"
          viewBox="0 0 24 24"
          width="16"
        >
          <title>Add collaborators</title>
          <path d="M21 10a1 1 0 0 0-1 1v9c0 .932-.643 1.71-1.507 1.931C18.429 19.203 16.199 17 13.455 17H8.55c-2.745 0-4.974 2.204-5.037 4.933A1.999 1.999 0 0 1 2 20V6c0-1.103.897-2 2-2h9a1 1 0 1 0 0-2H4C1.794 2 0 3.794 0 6v14c0 2.206 1.794 4 4 4h14c2.206 0 4-1.794 4-4v-9a1 1 0 0 0-1-1zM8.549 19h4.906a3.05 3.05 0 0 1 3.045 3H5.505a3.05 3.05 0 0 1 3.044-3z"></path>
          <path d="M6.51 11.002c0 2.481 2.02 4.5 4.502 4.5 2.48 0 4.499-2.019 4.499-4.5s-2.019-4.5-4.5-4.5a4.506 4.506 0 0 0-4.5 4.5zm7 0c0 1.378-1.12 2.5-2.498 2.5-1.38 0-2.501-1.122-2.501-2.5s1.122-2.5 2.5-2.5a2.502 2.502 0 0 1 2.5 2.5zM23.001 3.002h-2.004V1a1 1 0 1 0-2 0v2.002H17a1 1 0 1 0 0 2h1.998v2.003a1 1 0 1 0 2 0V5.002h2.004a1 1 0 1 0 0-2z"></path>
        </svg>
      </div>

      {/* Phần "Share to" với các tùy chọn chia sẻ. */}
      <details className={styles['create-post-form__details']} open>
        <summary className={styles['create-post-form__details-summary']}>Share to</summary>
        <div className={styles['create-post-form__details-content']}>
          {/* Tùy chọn chia sẻ Threads. */}
          <RightBarItem
            image={user.avatarUrl}
            username={user.username}
            content="Threads – Private"
            isFamous={false}
            isStory={false}
            buttonText={
              <ToggleSwitch
                checked={isThreadsPrivate}
                onChange={() => setIsThreadsPrivate(!isThreadsPrivate)}
              />
            }
          />

          {/* Tùy chọn chia sẻ Facebook. */}
          <RightBarItem
            image={user.avatarUrl}
            username="Thành Nguyễn"
            content="Facebook – Only me"
            isFamous={true}
            isStory={false}
            buttonText={
              <ToggleSwitch
                checked={isFacebookOnlyMe}
                onChange={() => setIsFacebookOnlyMe(!isFacebookOnlyMe)}
              />
            }
          />
        </div>
      </details>

      {/* Phần "Accessibility" để thêm alt text. */}
      <details className={styles['create-post-form__details']}>
        <summary className={styles['create-post-form__details-summary']}>Accessibility</summary>
        <div className={styles['create-post-form__details-content']}>
          <p>
            Alt text describes your photos for people with visual impairments. Alt text will be
            automatically created for your photos or you can choose to write your own.
          </p>
          {/* Vùng nhập alt text với thumbnail. */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px' }}>
            <img
              src="http://googleusercontent.com/file_content/4"
              alt="Thumbnail"
              style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
            />
            <input
              type="text"
              placeholder="Write alt text..."
              style={{
                flexGrow: 1,
                padding: '8px 12px',
                border: '1px solid #dbdbdb',
                borderRadius: '4px',
                outline: 'none',
                height: '44px',
              }}
            />
          </div>
        </div>
      </details>

      {/* Phần "Advanced settings" với các tùy chọn nâng cao. */}
      <details className={styles['create-post-form__details']}>
        <summary className={styles['create-post-form__details-summary']}>Advanced settings</summary>
        <div className={styles['create-post-form__details-content']}>
          {/* Duyệt qua mảng các cài đặt để render. */}
          {[
            {
              label: 'Hide like and view counts on this post',
              description: `Only you will see the total number of likes and views on this post. You can change this later by going to the ... menu at the top of the post. To hide like counts on other people's posts, go to your account settings.`,
              link: 'Learn more',
              checked: hideLikes,
              onChange: () => setHideLikes(!hideLikes),
            },
            {
              label: 'Turn off commenting',
              description: `You can change this later by going to the ... menu at the top of your post.`,
              checked: turnOffComments,
              onChange: () => setTurnOffComments(!turnOffComments),
            },
            {
              label: 'Automatically share to Threads',
              description: `Always share your posts to Threads. You can change your audience on Threads settings`,
              link: 'Learn more',
              checked: autoShareThreads,
              onChange: () => setAutoShareThreads(!autoShareThreads),
            },
            {
              label: 'Automatically share to Facebook',
              description: `Always share your posts to Facebook. You can change your audience on Facebook settings.`,
              link: 'Learn more',
              checked: autoShareFacebook,
              onChange: () => setAutoShareFacebook(!autoShareFacebook),
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {/* Thông tin cài đặt (tiêu đề, mô tả, link). */}
              <div>
                <h3>{item.label}</h3>
                <p style={{ fontSize: '13px', color: '#8e8e8e', lineHeight: '1.4' }}>
                  {item.description}
                  {item.link && (
                    <a
                      href="#"
                      style={{ color: '#00376b', textDecoration: 'none', marginLeft: '5px' }}
                    >
                      {item.link}
                    </a>
                  )}
                </p>
              </div>
              {/* Nút ToggleSwitch cho từng cài đặt. */}
              <ToggleSwitch checked={item.checked} onChange={item.onChange} />
            </div>
          ))}
        </div>
      </details>
    </div>
  );
};

// Định nghĩa PropTypes để kiểm tra kiểu dữ liệu cho props.
CreatePostFormRightPanel.propTypes = {
  user: PropTypes.shape({
    avatarUrl: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
  }).isRequired,
};

export default CreatePostFormRightPanel;