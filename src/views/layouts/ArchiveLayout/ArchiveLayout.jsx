import PropTypes from 'prop-types';
import styles from './ArchiveLayout.module.css';
import Footer from '@/views/components/Footer/Footer';
import LayoutWithLeftbar from '@/views/layouts/HomeLayout/HomeLayout';
export const ArchiveLayout = ({ children }) => {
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

ArchiveLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
