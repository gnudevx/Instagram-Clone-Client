import React from 'react';
import PropTypes from 'prop-types';
import styles from './ToggleSwitch.module.css';

const ToggleSwitch = ({ checked, onChange }) => {
  return (
    <div
      className={`${styles['toggle-switch']} ${checked ? styles['toggle-switch--checked'] : ''}`}
      onClick={onChange}
    >
      <div
        className={`${styles['toggle-switch__handle']} ${checked ? styles['toggle-switch__handle--checked'] : ''}`}
      />
    </div>
  );
};

ToggleSwitch.propTypes = {
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default ToggleSwitch;
