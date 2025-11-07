export const defaultPasswordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
};

export const validatePasswordForm = (form) => {
    const errors = {};

    if (!form.currentPassword) {
        errors.currentPassword = 'Please enter current password';
    }

    if (form.newPassword.length < 8) {
        errors.newPassword = 'Password must be at least 8 characters';
    }

    if (form.newPassword !== form.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
    }

    return errors;
};