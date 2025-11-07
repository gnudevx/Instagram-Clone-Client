import React from 'react';
import PropTypes from 'prop-types';
import styles from './MoreOptionItem.module.css';

// Component MoreOptionItem: Hiển thị một mục có thể nhấp được trong menu tùy chọn.
const MoreOptionItem = ({
  label, // Nhãn hiển thị trên nút
  onClick, // Hàm xử lý khi nhấp
  isDanger, // Cờ hiệu để áp dụng style nguy hiểm
}) => {
  // Tạo danh sách các class CSS cho nút, thêm class đặc biệt nếu isDanger là true.
  const classNames = [
    styles['more-option-item'],
    isDanger && styles['more-option-item--red'],
  ]
    .filter(Boolean) // Lọc bỏ các giá trị null/undefined
    .join(' '); // Nối các class thành một chuỗi

  return (
    // Nút HTML hiển thị nhãn và có thể nhấp được.
    <button className={classNames} onClick={onClick}>
      {label}
    </button>
  );
};

// Định nghĩa PropTypes để kiểm tra kiểu dữ liệu của các props.
MoreOptionItem.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  isDanger: PropTypes.bool,
};

// Định nghĩa giá trị mặc định cho các props không bắt buộc.
MoreOptionItem.defaultProps = {
  onClick: () => {},
  isDanger: false,
};

export default MoreOptionItem;