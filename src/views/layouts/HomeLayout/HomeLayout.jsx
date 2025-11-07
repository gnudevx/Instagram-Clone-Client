import React, { useContext } from 'react';
import PropTypes from 'prop-types'; // Import PropTypes
import Leftbar from '@/views/components/Leftbar/Leftbar.jsx';
import { SideBarContext } from '@/contexts/SideBarContext';
import { SwitchAccountModal } from '@/views/components/SwitchAccountModal/SwitchAccountModal';

// Layout bao gồm Leftbar và nội dung chính
const HomeLayout = ({ children, compact }) => {
  const { isSwitchAccount, setIsSwitchAccount } = useContext(SideBarContext);
  return (
    // <div style={{ display: 'flex', height: '100vh' }}>
    //   {/* <Leftbar /> */}
    //   <div style={{ width: ' clamp(75px, 8vw, 83px)' }}>
    //     <Leftbar />
    //   </div>
    //   <div
    //     style={{
    //       flex: 1,
    //       overflowY: 'auto',
    //       position: 'relative',
    //       // marginLeft: 'clamp(240px, 18vw, 260px)',
    //     }}
    //   >
    //     {children}
    //   </div>
    // </div>
    <div style={{ display: 'flex', height: '100vh' }}>
      <div
        style={{
          width: compact ? 'clamp(76px, 8vw, 83px)' : 0,
        }}
      >
        <Leftbar compact={compact} />
      </div>
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          position: 'relative',
          marginLeft: compact ? 0 : 'clamp(240px, 18vw, 260px)',
        }}
      >
        {children}
      </div>
      {/* Modal để chuyển đổi tài khoản */}
      <SwitchAccountModal isOpen={isSwitchAccount} onClose={() => setIsSwitchAccount(false)} />
    </div>
  );
};

// Khai báo propTypes
HomeLayout.propTypes = {
  children: PropTypes.node.isRequired,
  compact: PropTypes.bool,
};
HomeLayout.defaultProps = {
  compact: false,
};
export default HomeLayout;
