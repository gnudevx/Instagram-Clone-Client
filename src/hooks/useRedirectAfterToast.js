import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// Custom hook để hiển thị thông báo Toast và chuyển hướng.
export const useRedirectAfterToast = () => {
  const navigate = useNavigate();

  const showToastAndRedirect = (type, message, path, toastId) => {
    toast[type](message, toastId ? { id: toastId } : undefined);
    navigate(path);
  };

  return { showToastAndRedirect };
};
