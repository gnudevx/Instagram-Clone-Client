import React from 'react';
import { Outlet } from 'react-router-dom';
// import EditProfileForm from '../../pages/EditProfilePage/EditProfileForm/EditProfileForm';
// import ChangePasswordForm from '../../pages/EditProfilePage/ChangePassword/ChangePasswordForm';
import Sidebar from '../../components/EditProfileSidebar/EditProfileSidebar';
import styles from './EditProfileLayout.module.css'; // Assuming you have a CSS file for styles
import HomeLayout from '../HomeLayout/HomeLayout';

const EditProfilePage = () => {

    // const [selectedTab, setSelectedTab] = useState('editProfile')
    // const handleSelectTab = (key) => {
    //     setSelectedTab(key)
    // }
    // const renderContent = () => {
    //     switch (selectedTab) {
    //         case 'editProfile':
    //             return <EditProfileForm />
    //         case 'changePassword':
    //             return <ChangePasswordForm />
    //     }
    // }
    return (
        <HomeLayout>
            <div className={styles['edit-profile']} >
                <Sidebar />
                <div className={styles['edit-profile__content']}>
                    {/* {renderContent()} */}
                    <Outlet />
                </div>
            </div>
        </HomeLayout>
    );
}
export default EditProfilePage;