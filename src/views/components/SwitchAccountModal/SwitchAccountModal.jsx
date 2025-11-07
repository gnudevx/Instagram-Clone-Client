import CenteredModal from '../CenteredModal/CenteredModal';
import { MdOutlineClose } from 'react-icons/md';
import RightBarItem from '../Rightbar/RightbarItem/RightbarItem';
import { FaCircleCheck } from 'react-icons/fa6';
import styles from './SwitchAccountModal.module.css';
import PropTypes from 'prop-types';
import imageLogin from '@/assets/image_login.webp';

// Component hiển thị để chuyển đổi tài khoản.
export const SwitchAccountModal = ({ isOpen = false, onClose }) => {
  return (
    <CenteredModal isOpen={isOpen} onClose={onClose}>
      <div className={styles['switch']}>
        <div className={styles['switch__header']}>
          <h3>Switch accounts</h3>
          <MdOutlineClose onClick={onClose} />
        </div>
        <div className={styles['switch__content']}>
          <RightBarItem
            image={imageLogin}
            username={'username_abc'}
            buttonText={<FaCircleCheck size={22} />}
          />
        </div>
        <div className={styles['switch__footer']}>Log into an Existing Account</div>
      </div>
    </CenteredModal>
  );
};

SwitchAccountModal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};
