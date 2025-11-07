import PropTypes from 'prop-types';
import { FaThreads } from 'react-icons/fa6';
import React from 'react';
import { MdOpenInNew } from 'react-icons/md';
import { MdOutlineArrowBackIosNew } from 'react-icons/md';
import styles from './MenuMoreOption.module.css';
import LeftBarItem from '../Leftbar/LeftbarItem/LeftbarItem';
import { useMenuMoreOptionViewModel } from '@/viewmodels/useMenuMoreOptionViewModel';

/**
 * @component MenuMoreOption
 * Hiển thị menu mở rộng khi người dùng click vào nút "More" trong Leftbar.
 *
 * @param {Object} props - Props mặc định truyền từ TippyJS.
 * @param {Function} setIsSwitchAccount - Hàm mở ModalSwitchAccount khi nhấn "Switch".
 * @param {Object} current - Menu hiện tại đang hiển thị (lấy từ cuối mảng history).
 * @param {Array} historyMoreOption - Danh sách các menu cha/con đã click (dùng để quay lại).
 * @function handleBack - Quay lại menu trước đó khi click icon quay lại.
 *
 * @function renderItems - Render nội dung các item trong menu hiện tại.
 */
export const MenuMoreOption = (props) => {
  const { setIsSwitchAccount, current, handleBack, historyMoreOption, setHistoryMoreOption } =
    useMenuMoreOptionViewModel();
  const renderItems = () =>
    current.data.map((item, index) => (
      <LeftBarItem
        key={index}
        label={item.label}
        icon={item?.icon}
        onClick={() => {
          // Nếu như menu có children thì set lại historyMoreOption để hiển thị giao diện menu con.
          if (item.children) {
            setHistoryMoreOption((prev) => [
              ...prev,
              { label: item.label, data: item.children, icon: item.icon },
            ]);
          }
          // Không thì sử dụng event onClick
          else {
            item?.onClick?.();
          }
        }}
      />
    ));

  return (
    <div
      className={styles['more-option']}
      {...props}
      style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '20vw',
        maxWidth: '300px',
        border: '1px solid rgba(0, 0, 0, 0.1)',
        boxShadow: '0 0 5px 3px rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* Khi tới menu phân cấp 2 sẽ lấy nội dung của menu phân cấp 1 vừa click làm header*/}
      {historyMoreOption.length > 1 && (
        <div className={styles['more-option__level2-header']}>
          <MdOutlineArrowBackIosNew className={styles['grid-icon__left']} onClick={handleBack} />
          <div className={styles['grid-title']}>{current.label || 'Back'}</div>
          <div className={styles['grid-icon__right']}>{current.icon}</div>
        </div>
      )}

      {/* Render ra các menu tùy theo từng phân cấp */}
      <div className={styles['more-option__settings']}>{renderItems()}</div>

      {/* Các menu Threads, SwitchAccount, Logout chỉ có ở phân cấp 1 */}
      <div className={historyMoreOption.length > 1 && styles['hidden']} style={{ width: '100%' }}>
        {/* Menu Threads */}
        <div className={styles['more-option__threads']}>
          <LeftBarItem key={'thread'} label={'Threads'} icon={<FaThreads />} />
          <div className={styles['more-option__threads--icon']}>
            <MdOpenInNew size={20} />
          </div>
        </div>

        {/* Menu SwitchAccount */}
        <div className={styles['more-option__switch']}>
          <LeftBarItem
            key={'switch'}
            label={'Switch accounts'}
            onClick={() => setIsSwitchAccount(true)}
          />
        </div>

        {/* Menu Logout */}
        <div className={styles['more-option__logout']}>
          <LeftBarItem key={'logout'} label={'Log out'} />
        </div>
      </div>
    </div>
  );
};

MenuMoreOption.propTypes = {
  props: PropTypes.object,
};
