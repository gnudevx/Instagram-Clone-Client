import { SideBarProvider } from './SideBarContext';
import PropTypes from 'prop-types';

export const AppProvider = ({ children }) => {
  return <SideBarProvider>{children}</SideBarProvider>;
};

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
