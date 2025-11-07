import PropTypes from 'prop-types';
import styles from './SearchLayout.module.css';

// Layout được sử dụng ở SearchPage và NotificationPage.
const SearchLayout = ({ children }) => {
  return <div className={styles['searchLayout']}>{children}</div>;
};
SearchLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
export default SearchLayout;
