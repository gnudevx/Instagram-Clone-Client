import PropTypes from 'prop-types';
import { createContext, useState } from 'react';

export const SideBarContext = createContext();

export const SideBarProvider = ({ children }) => {
  const [selectedItem, setSelectedItem] = useState('Home');
  const [isSwitchAccount, setIsSwitchAccount] = useState(false);
  return (
    <SideBarContext.Provider
      value={{ selectedItem, setSelectedItem, isSwitchAccount, setIsSwitchAccount }}
    >
      {children}
    </SideBarContext.Provider>
  );
};

SideBarProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
