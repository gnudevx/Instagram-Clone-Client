import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styles from './CenteredModal.module.css';

const CenteredModal = ({ isOpen, children, style, onClose }) => {
  const modalRef = useRef(); // Reference to the modal container

  useEffect(() => {
    // Function to handle clicks outside the modal
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose(); // Close the modal if click is outside
      }
    };

    // Add event listener when the modal is open
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    // Cleanup the event listener when component unmounts or isOpen changes
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);
  if (!isOpen) return null;

  return (
    <div className={styles.backdrop}>
      <div ref={modalRef} className={styles.modal} style={style}>
        {children}
      </div>
    </div>
  );
};

CenteredModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  style: PropTypes.object,
  children: PropTypes.node.isRequired,
  onClose: PropTypes.func,
};

export default CenteredModal;
