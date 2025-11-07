import { SideBarContext } from '@/contexts/SideBarContext';
import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Object để map từ url sang label của LeftbarItem.
const pathToLabel = {
  '/home': 'Home',
  '/profile': 'Profile',
  '/messages': 'Messages',
  '/explore': 'Explore',
  '/reels': 'Reels',
};

/**
 * @viewmodel được sử dụng ở Leftbar Component.
 */
export const useLeftbarViewModel = () => {
  const { selectedItem, setSelectedItem } = useContext(SideBarContext);
  const [isModal, setIsModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isToggle =
    selectedItem === 'Search' || selectedItem === 'Notifications' || selectedItem === 'Messages';

  // Logic: Luôn setSelectedItem với value: item.label. (Ngoại trừ nút More) => Để có hiệu ứng active ở thành phần được chọn. //
  const handleClick = (item) => {
    setSelectedItem(item.label);
    if (item.label !== 'More') {
      if (item.path) {
        navigate(item.path);
      } else {
        if (item.label === selectedItem) {
          // Chuyển từ URL thành Label qua Object pathToLabel.
          // Dùng để thêm hiệu ứng active ở Page đang hiển thị.
          setSelectedItem(pathToLabel[location.pathname]);
        }
      }
    }
  };

  // Show/Hidden OptionMenu khi click vô nút More.
  const handleClickMoreOption = () => {
    setIsModal((prev) => !prev);
  };

  //Khi reload lại trang thì luôn có hiệu ứng active ở trang đang hiển thị.
  useEffect(() => {
    setSelectedItem(pathToLabel[location.pathname]);
  }, []);

  return {
    selectedItem,
    isToggle,
    handleClick,
    isModal,
    handleClickMoreOption,
  };
};
