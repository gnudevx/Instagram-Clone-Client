import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import PropTypes from 'prop-types';
import authService from '@/services/authService';
import { useRedirectAfterToast } from '@/hooks/useRedirectAfterToast';

// Hàm tạo ra xử lý thông báo và chuyển hướng tùy theo login hoặc register.
const createAuthHandlers = (showToastAndRedirect) => ({
  login: async (data) => {
    try {
      await authService.login(data);
      showToastAndRedirect('success', 'Login successful', '/home', 'login');
    } catch {
      showToastAndRedirect('error', 'Login failed', '/login', 'login');
    }
  },

  register: async (data) => {
    try {
      await authService.register(data);
      showToastAndRedirect('success', 'Account created', '/login', 'register');
    } catch {
      showToastAndRedirect('error', 'Register failed', '/register', 'register');
    }
  },
});
/**
 * @viewmodel được dùng chung ở LoginPage và RegisterPage để xác thực thông tin.
 *
 * @param {String} actionType - dùng để phân biệt Login hay Register?
 * @param {ZodObject} schema - Schema validate (điều kiện từng input field).
 */
export const useAuthViewModel = (actionType, schema) => {
  // Custom lại useForm sử dụng resolver là zodResolver với schema tự khai báo ở thư mục models.
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  const { showToastAndRedirect } = useRedirectAfterToast();
  const authHandlers = createAuthHandlers(showToastAndRedirect);

  // Xử lý logic khi ấn Submit
  const onSubmit = async (data) => {
    try {
      // Chỉ được 2 loại hành động là ở LoginPage và RegisterPage.
      if (!authHandlers[actionType]) {
        throw new Error(`No handler found for action: ${actionType}`);
      }

      await authHandlers[actionType](data);
      reset();
    } catch (err) {
      console.error(`[${actionType}] Failed:`, err);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    reset,
    onSubmit,
  };
};

useAuthViewModel.propTypes = {
  actionType: PropTypes.string.isRequired,
  schema: PropTypes.object.isRequired,
};
