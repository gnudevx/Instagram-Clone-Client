import React from 'react';
import PropTypes from 'prop-types';
import styles from './EmptyState.module.css'; // Import CSS Modules

// Component EmptyState: Hiển thị trạng thái rỗng hoặc không có dữ liệu.
// Thường bao gồm một icon, tiêu đề và mô tả.
const EmptyState = ({
  icon: IconComponent, // Component Icon để hiển thị (ví dụ: SVG)
  heading, // Tiêu đề chính
  description, // Mô tả chi tiết
  headingStyle, // Style tùy chỉnh cho tiêu đề
}) => {
  return (
    // Container chính của EmptyState.
    <div className={styles.emptyStateContainer}>
      {/* Wrapper cho icon. */}
      <div className={styles.iconWrapper}>
        {/* Render IconComponent nếu có. */}
        {IconComponent && <IconComponent />}{' '}
      </div>
      {/* Tiêu đề chính với style tùy chỉnh. */}
      <h2 className={styles.heading} style={headingStyle}>
        {heading}
      </h2>
      {/* Mô tả chi tiết. */}
      <span className={styles.description}>{description}</span>
    </div>
  );
};

// Định nghĩa PropTypes để component rõ ràng hơn.
EmptyState.propTypes = {
  icon: PropTypes.elementType, // icon sẽ là một React component (ví dụ: SVG)
  heading: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  headingStyle: PropTypes.string,
};

export default EmptyState;
