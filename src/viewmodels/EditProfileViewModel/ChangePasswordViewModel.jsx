import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { validatePasswordForm, defaultPasswordForm } from '@/models/EditProfile/ChangePasswordModel';

export const useChangePasswordViewModel = () => {
    const [form, setForm] = useState(defaultPasswordForm);
    const [errors, setErrors] = useState({});
    const [modalOpen, setModalOpen] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpError, setOtpError] = useState('');
    const [mockOtp, setMockOtp] = useState('');

    const handleSendCode = async (e) => {
        e.preventDefault();
        setErrors({});
        setOtpError('');
        const validationErrors = validatePasswordForm(form);
        if (form.newPassword === form.currentPassword) {
            validationErrors.newPassword = 'New password must be different from current password';
        }
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            // Kiểm tra currentPassword với backend
            const res = await axios.post(
                'http://localhost:5000/api/users/accounts/verify-password',
                { currentPassword: form.currentPassword },
                { withCredentials: true }
            );
            if (!res.data.valid) {
                setErrors({ currentPassword: 'Current password is incorrect' });
                return;
            }
            // Nếu đúng, tạo OTP mock
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            setMockOtp(otp);
            setModalOpen(true);
            console.log('Mock OTP:', otp); // giả lập gửi mail/sms
        } catch (err) {
            toast.error(err.response?.data?.message || 'Something went wrong');
        }
    };

    const handleConfirmOtp = async (code) => {
        setOtpError('');
        setOtpLoading(true);
        try {
            if (code !== mockOtp) {
                setOtpError('Invalid code');
                return;
            }

            const res = await axios.put(
                'http://localhost:5000/api/users/accounts/password',
                {
                    currentPassword: form.currentPassword,
                    newPassword: form.newPassword,
                },
                { withCredentials: true }
            );

            toast.success(res?.data?.message || 'Password changed successfully!');
            setForm(defaultPasswordForm);
            setErrors({});
            setOtpError('');
            setModalOpen(false);
        } catch (err) {
            setOtpError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setOtpLoading(false);
        }
    };

    return {
        form,
        setForm,
        errors,
        modalOpen,
        otpLoading,
        otpError,
        handleSendCode,
        handleConfirmOtp,
        setModalOpen,
    };
};
