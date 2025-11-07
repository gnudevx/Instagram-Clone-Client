import React from 'react';
import PropTypes from 'prop-types';
import styles from './LeftbarItem.module.css';
import clsx from 'clsx';

/**
 * @component LeftbarItem
 * Thành phần bên trong leftbar bao gồm 1 icon và 1 label.
 *
 * @param {Element} icon - Icon được truyền vô thông React Element.
 * @param {String} label - Tên của thành phần đó. Ví dụ: Home, Search ....
 * @param {Bool} selected - (True => Được css khác với các thành phần còn lại trong Leftbar).
 * @param {Function} onClick - Event khi ấn vô thành phần.
 */
const LeftBarItem = ({ icon, label, selected = false, onClick }) => {
  const content = (
    <div
      className={clsx(styles['menu-item'], {
        [styles['active']]: selected,
      })}
      onClick={onClick}
    >
      <span
        className={clsx(styles['icon'], {
          [styles['toggleIcon']]: selected && (label === 'Search' || label === 'Notifications'),
        })}
      >
        {icon}
      </span>
      <label className={styles['label']}>{label}</label>
    </div>
  );
  return content;
};

LeftBarItem.propTypes = {
  icon: PropTypes.element.isRequired,
  label: PropTypes.string.isRequired,
  selected: PropTypes.bool,
  onClick: PropTypes.func,
};

export default LeftBarItem;
