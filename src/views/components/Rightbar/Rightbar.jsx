import React, { useContext } from 'react';
import RightBarItem from './RightbarItem/RightbarItem';
import styles from './Rightbar.module.css';
import imageLogin from '@/assets/image_login.webp';
import { SideBarContext } from '@/contexts/SideBarContext';
import Footer from '../Footer/Footer';
import Tippy from '@tippyjs/react';
import { ProfileTrailerModal } from '../ProfileTrailerModal/ProfileTrailerModal';
import { useNavigate } from 'react-router-dom';
const dataSuggested = [
  {
    image: imageLogin,
    username: 'imkiritichanaimkiritichanaimkiritichanaimkiritichana',
    content: 'Follows you',
    isFamous: true,
    buttonText: 'Follow',
  },
  {
    image: imageLogin,
    username: 'user1',
    content: 'User2',
    isFamous: false,
    buttonText: 'Follow',
  },
  {
    image: imageLogin,
    username: 'user2',
    content: 'User2',
    isFamous: false,
    buttonText: 'Follow',
  },
  {
    image: imageLogin,
    username: 'user3',
    content: 'User3',
    isFamous: false,
    buttonText: 'Follow',
  },
];

/**
 * @component SuggestedForYou
 * Hiển thị danh sách các user được hệ thống gợi ý để follow.
 */
export const SuggestedForYou = () => {
  const navigate = useNavigate();
  return (
    <div className={styles['suggestions']}>
      {/* Header */}
      <div className={styles['suggestions-header']}>
        <h3>Suggested for you</h3>
        <span className={styles['see-all']}>See All</span>
      </div>

      {/* Content: Hiển thị các user được hệ thống gợi ý sử dụng Tippy để Hover hiển thị info */}
      {dataSuggested.map((item, index) => {
        return (
          <Tippy
            interactive={true}
            trigger="mouseenter"
            content={<ProfileTrailerModal />}
            placement="bottom"
            animation="fade"
            arrow={false}
            offset={[-50, 0]}
            delay={[350, 0]}
            key={index}
          >
            <div>
              <RightBarItem
                image={item.image}
                username={item.username}
                content={item.content}
                isFamous={item.isFamous}
                buttonText={
                  <p className={styles['rightbar__info-buttonText']}>{item.buttonText}</p>
                }
                onClickIcon={() => console.log('Button text: Follow or Switch clicked')}
                onNavigateProfile={() => navigate('/profile')}
              />
            </div>
          </Tippy>
        );
      })}
    </div>
  );
};
/**
 * @component RightBar
 * Layout để hiển thị thông tin cá nhân và SuggestedForYou component.
 *
 * @param {Bool} isSwitchAccount - Lấy biến toàn cục ở Context để mở @component SwitchAccountModal
 * @param {Function} setIsSwitchAccount - Set lại giá trị khi đóng/mở @component như trên.
 */
const RightBar = () => {
  const { setIsSwitchAccount } = useContext(SideBarContext);
  const navigate = useNavigate();
  return (
    <>
      <div className={styles['rightbar']}>
        {/* Header: Hiển thị thông tin cá nhân của người dùng */}
        <div className={styles['rightbar-header']}>
          <RightBarItem
            image={imageLogin}
            username={'upvox_'}
            content={'Upvox'}
            isFamous={false}
            buttonText={<p className={styles['rightbar__info-buttonText']}>Switch</p>}
            onClickIcon={() => setIsSwitchAccount(true)}
            onNavigateProfile={() => navigate('/profile')}
          />
        </div>
        {/* Content: Hiển thị danh sách user gợi ý */}
        <SuggestedForYou />

        {/* Footer */}
        <div className={styles['rightbar-footer']}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default RightBar;
