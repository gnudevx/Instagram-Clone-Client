// import { exact } from 'prop-types';
import React from 'react';
import LoginPage from '@view/pages/LoginPage/LoginPage.jsx';
const RegisterPage = React.lazy(() => import('@view/pages/RegisterPage/RegisterPage.jsx'));
const publicRoutes = [
  {
    path: '/',
    element: LoginPage,
  },
  {
    path: '/login',
    element: LoginPage,
  },
  {
    path: '/register',
    element: RegisterPage,
  },

];

export default publicRoutes;
