import { TbMessageReport } from 'react-icons/tb';
import { LuSettings, LuSquareActivity, LuBookmark, LuSun } from 'react-icons/lu';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SideBarContext } from '@/contexts/SideBarContext';
import ToggleSwitch from '@/views/components/ToggleSwitch/ToggleSwitch';

/**
 * @viewmodel được sử dụng ở Menu khi ấn vô nút More.
 */
export const useMenuMoreOptionViewModel = () => {
  const navigate = useNavigate();
  const { setIsSwitchAccount } = useContext(SideBarContext);

  // Nội dung các menu.
  const moreSettingItems = [
    { label: 'Settings', icon: <LuSettings />, onClick: () => navigate('/edit') },
    { label: 'Your activity', icon: <LuSquareActivity /> },
    { label: 'Saved', icon: <LuBookmark />, onClick: () => navigate('/profile/saved') },
    {
      label: 'Switch appearance',
      icon: <LuSun />,
      children: [{ label: 'Dark mode', icon: <ToggleSwitch /> }],
    },
    { label: 'Report a problem', icon: <TbMessageReport /> },
  ];

  // Hook để lưu trữ thông tin menu mà người dùng đã click.
  // Ví dụ: Có menu 2 cấp: A, B -> B1, B2, C. Với A,B,C là menu cấp 1 (cha). B1,B2 là menu cấp 2 của B (con).
  // Ban đầu hiển thị UI thì sẽ set A,B,C vô hook.
  // => Hook: [data:{A,B,C}]
  // Khi Click vô menu B để chuyển hướng sang menu cấp 2 là B1 và B2.
  // => Hook: [data: {A,B,C}, {label:B, data: [B1,B2], icon: B.icon}]
  const [historyMoreOption, setHistoryMoreOption] = useState([{ data: moreSettingItems }]);

  // Biến lấy menu hiện tại đang được hiển thị.
  const current = historyMoreOption[historyMoreOption.length - 1];

  // Hàm xóa phần tử cuối trong hook. Để quay về menu trước.
  const handleBack = () => {
    setHistoryMoreOption((prev) => prev.slice(0, historyMoreOption.length - 1));
  };

  return {
    setIsSwitchAccount,
    current,
    handleBack,
    historyMoreOption,
    setHistoryMoreOption,
  };
};
