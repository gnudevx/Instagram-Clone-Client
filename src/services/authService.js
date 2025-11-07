import axiosClient from './axiosClient';

const authService = {
  login: (loginSchema) => axiosClient.post('/auth/login', loginSchema),
  register: (registerSchema) => axiosClient.post('/auth/register', registerSchema),
  refreshToken: () => axiosClient.get('/auth/refresh-token'),
  logout: () => axiosClient.post('/auth/logout'),
};

export default authService;
