// ================== Import thư viện & component ==================
import React from 'react';
import styles from './Leftbar.module.css';
import { AiOutlineSearch, AiOutlineHeart, AiOutlineMenu } from 'react-icons/ai';
import { MdOutlineExplore, MdExplore, MdOndemandVideo } from 'react-icons/md';
import { FaRegUserCircle, FaUserCircle, FaSearch, FaHeart } from 'react-icons/fa';
import { BsPlusSquare } from 'react-icons/bs';
import LeftBarItem from './LeftbarItem/LeftbarItem.jsx';
import { LuSend } from 'react-icons/lu';
import { GoHome, GoHomeFill } from 'react-icons/go';
import { PiVideoFill } from 'react-icons/pi';
import { RiSendPlaneFill } from 'react-icons/ri';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { HiOutlineCamera } from 'react-icons/hi2';
import SearchPage from '@/views/pages/SearchPage/SearchPage';
import { useLeftbarViewModel } from '@/viewmodels/useLeftbarViewModel';
import NotificationPage from '@/views/pages/NotificationPage/NotificationPage';
import Tippy from '@tippyjs/react/headless';
import { MenuMoreOption } from '../MenuMoreOption/MenuMoreOption';
import useEmptyPostsViewModel from '@/viewmodels/useEmptyPostsViewModel';
import CenteredModal from '../CenteredModal/CenteredModal';
import CreateNewPostLayout from '@/views/layouts/CreateNewPostLayout/CreateNewPostLayout';

// ================== Cấu hình menu chính ==================
const menuItems = [
  {
    label: 'Home',
    iconOutline: <GoHome />,
    iconFill: <GoHomeFill />,
    path: '/home',
    isHideIcon: false,
  },
  { label: 'Search', iconOutline: <AiOutlineSearch />, iconFill: <FaSearch />, isHideIcon: true },
  {
    label: 'Explore',
    iconOutline: <MdOutlineExplore />,
    iconFill: <MdExplore />,
    path: '/explore',
    isHideIcon: false,
  },
  {
    label: 'Reels',
    iconOutline: <MdOndemandVideo />,
    iconFill: <PiVideoFill />,
    path: '/reels',
    isHideIcon: false,
  },
  {
    label: 'Messages',
    iconOutline: <LuSend />,
    iconFill: <RiSendPlaneFill />,
    path: '/messages',
    isHideIcon: true,
  },
  {
    label: 'Notifications',
    iconOutline: <AiOutlineHeart />,
    iconFill: <FaHeart />,
    isHideIcon: true,
  },
  { label: 'Create', iconOutline: <BsPlusSquare />, isHideIcon: false },
  {
    label: 'Profile',
    iconOutline: <FaRegUserCircle />,
    iconFill: <FaUserCircle />,
    path: '/profile',
    isHideIcon: false,
  },
];

// ================== Mục menu "More" dùng tippy ==================
const menuItemMore = {
  label: 'More',
  iconOutline: <AiOutlineMenu />,
  iconFill: <AiOutlineMenu />,
  isHideIcon: false,
};

/**
 * @component Leftbar.
 *
 * @param {String} selectedItem - Trang đang hiển thị.
 * @param {Bool} isToggle - Khi nhấn vô nút Search | Messages | Notifications sẽ có hiệu ứng.
 * @param {Function} handleClick - Sự kiện khi ấn vô từng LeftBarItem.
 * @param {Bool} isModal - Dùng 1 state riêng để quản lý khi ấn vô nút More ở Leftbar.
 * @param {Function} handleClickMoreOption - Ẩn/Tắt khi ấn vô nút More.
 *
 */


const Leftbar = () => {
  const { selectedItem, isToggle, handleClick, isModal, handleClickMoreOption } =
    useLeftbarViewModel();

  const { isModalOpen, handleOpenModal, handleCloseModal, layoutRef, handleModalClose } =
    useEmptyPostsViewModel();

  return (
    <>
      {/* ========== Thanh Leftbar chính ========== */}
      <div className={clsx(styles['leftbar'], isToggle && styles['toggle'])}>
        {/* Logo (thu gọn thành icon nếu toggle) */}
        <Link className={styles['logo']} to="/home">
          {isToggle ? <HiOutlineCamera /> : 'Instagram'}
        </Link>

        {/* ========== Menu items chính ========== */}
        <div className={styles['menu']}>
          {menuItems.map((item) => {
            const isActive = selectedItem === item.label;
            return (
              <LeftBarItem
                key={item.label}
                icon={isActive && item.iconFill ? item.iconFill : item.iconOutline}
                label={item.label}
                selected={isActive}
                onClick={() => {
                  if (item.label !== 'Create') {
                    return handleClick(item);
                  } else {
                    return handleOpenModal();
                  }
                }}
              />
            );
          })}
        </div>

        {/* ========== Mục "More" có hiển thị menu Tippy ========== */}
        <Tippy
          visible={isModal}
          render={(attrs) => <MenuMoreOption props={attrs} />}
          interactive={true}
          placement="top"
          onClickOutside={handleClickMoreOption}
        >
          <div className={styles['menu-more']}>
            <LeftBarItem
              key={menuItemMore.label}
              icon={isModal ? menuItemMore.iconFill : menuItemMore.iconOutline}
              label={menuItemMore.label}
              selected={isModal}
              onClick={handleClickMoreOption}
            />
          </div>
        </Tippy>
      </div>

      {/* ========== Modal hiển thị trang Search khi click "Search" ========== */}
      <div
        className={clsx(
          styles['modalToggleClick'],
          selectedItem === 'Search' && styles['modalToggleClick--active']
        )}
        key={'search'}
      >
        {selectedItem === 'Search' && <SearchPage />}
      </div>

      {/* ========== Modal hiển thị trang Notifications khi click "Notifications" ========== */}
      <div
        className={clsx(
          styles['modalToggleClick'],
          selectedItem === 'Notifications' && styles['modalToggleClick--active']
        )}
        key={'noti'}
      >
        {selectedItem === 'Notifications' && <NotificationPage />}
      </div>

      <CenteredModal
        isOpen={isModalOpen}
        style={{ width: 'fit-content' }}
        onClose={handleModalClose}
      >
        <CreateNewPostLayout ref={layoutRef} onForceClose={handleCloseModal} />
      </CenteredModal>
    </>
  );
};

export default Leftbar;
