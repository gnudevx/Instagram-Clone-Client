import EditProfileForm from '@/views/pages/EditProfilePage/EditProfileForm/EditProfileForm';
import ChangePassword from '@/views/pages/EditProfilePage/ChangePassword/ChangePasswordForm';
import React from 'react';
const ProfilePage = React.lazy(() => import('@view/pages/ProfilePage/ProfilePage.jsx'));
// const ProfileTabs = React.lazy(() => import('@view/components/ProfileTabs/ProfileTabs.jsx'));
const Home = React.lazy(() => import('@view/pages/HomePage/HomePage.jsx'));
const Reels = React.lazy(() => import('@view/pages/ReelsPage/ReelsPage.jsx'));
const EditProfilePage = React.lazy(
  () => import('@/views/layouts/EditProfileLayout/EditProfileLayout.jsx')
);
const MessagePage = React.lazy(() => import('@view/pages/MessagePage/MessagePage.jsx'));
const ArchivePage = React.lazy(() => import('@view/pages/ArchivePage/ArchivePage'))
const StoryPage = React.lazy(() => import('@/views/pages/StoryPage/StoryPage.jsx'));
const ExplorePage = React.lazy(() => import('@/views/pages/ExplorePage/ExplorePage'))
const CreateStory = React.lazy(() => import('@/views/components/Story/CreateStory/CreateStoryModal.jsx'));
const privateRoutes = [
  {
    path: '/profile',
    element: ProfilePage,
  },
  {
    path: '/profile/:tabName',
    element: ProfilePage,
  },
  {
    path: '/home',
    element: Home,
  },
  {
    path: '/accounts',
    element: EditProfilePage,
    children: [
      {
        path: 'edit',
        element: EditProfileForm,
      },
      {
        path: 'password',
        element: ChangePassword,
      },
    ],
  },
  {
    path: '/messages',
    element: MessagePage,
  },
  {
    path: '/archive/stories',
    element: ArchivePage,
  },
  {
    path: '/reels',
    element: Reels,
  },
  {
    path: '/story/:uid/:sid',
    element: StoryPage,
  },
  {
    path: '/explore',
    element: ExplorePage,
  },
  {
    path: '/create-story',
    element: CreateStory,
  },
];

export default privateRoutes;
