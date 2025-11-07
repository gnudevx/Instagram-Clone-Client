import PropTypes from 'prop-types';
import styles from './ProfileLayout.module.css';
import Footer from '@/views/components/Footer/Footer';
import LayoutWithLeftbar from '@/views/layouts/HomeLayout/HomeLayout';

// Layout sử dụng ở ProfilePage.
export const ProfileLayout = ({ children }) => {
  return (
    <LayoutWithLeftbar>
      <div className={styles['main']}>
        <main className={styles['mainContent']}>
          <div className={styles['container']}>{children}</div>
          <div className={styles['footer']}>
            <Footer />
          </div>
        </main>
      </div>
    </LayoutWithLeftbar>
  );
};

ProfileLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
