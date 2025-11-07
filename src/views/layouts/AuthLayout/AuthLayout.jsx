import PropTypes from 'prop-types';
import styles from './AuthLayout.module.css';
import Footer from '@/views/components/Footer/Footer';
console.time('AuthLayout render');

// Layout sử dụng ở Login và RegisterPage.
const AuthLayout = ({ children, isSignup = false, image }) => {
  return (
    <>
      <div className={styles['main']}>
        <div className={`${styles['container']} ${isSignup ? styles['slide'] : ''}`}>
          <div className={styles['auth-page']}>
            {/* Image */}
            <div className={styles['auth-page__left']}>
              <img
                src={image}
                alt="Instagram login"
                className={styles['auth-page__image']}
                fetchPriority="high"
                loading="eager"
                style={{ width: '500px', height: '450px' }}
              />
            </div>
            {children}
          </div>
        </div>
        <div className={styles['footer']}>
          <Footer />
        </div>
      </div>
    </>
  );
};
console.timeEnd('AuthLayout render');

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
  isSignup: PropTypes.bool,
  image: PropTypes.string.isRequired,
};

export default AuthLayout;
