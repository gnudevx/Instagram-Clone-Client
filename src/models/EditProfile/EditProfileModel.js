
import { z } from 'zod';
export const defaultForm = {
    fullname: 'Upvox',
    username: 'upvox_',
    website: '',
    bio: '',
    email: 'Email',
    phoneNumber: '+91 971',
    gender: 'Prefer not to say',
    showSuggestions: true,
};

export const validateName = (name) => {
    if (!name.trim()) return 'Tên không được để trống';
    const regex = /^[a-zA-ZÀ-ỹ\s]+$/;
    if (!regex.test(name)) return 'Tên không được chứa số hoặc ký tự đặc biệt';
    return null;
};



export const formatVietnameseName = (text) => {
    return text
        .split(/\s+/)
        .map(word => word.charAt(0).toLocaleUpperCase('vi') + word.slice(1).toLocaleLowerCase('vi'))
        .join(' ');
};
export const validateUsername = (username) => {
    if (!username.trim()) return 'Username không được để trống';

    const regex = /^[a-z0-9._]+$/;
    if (!regex.test(username)) {
        return 'Username chỉ được chứa chữ thường, số, dấu gạch dưới (_) và chấm (.)';
    }

    if (/^\./.test(username) || /\.$/.test(username)) {
        return 'Username không được bắt đầu hoặc kết thúc bằng dấu "."';
    }

    if (/[_.]{2,}/.test(username)) {
        return 'Username không được chứa "__" hoặc ".." liền nhau';
    }

    return null;
};
export const editProfileSchema = z.object({
    email: z
        .string()
        .trim()
        .optional()
        .or(z.literal(""))
        .refine(
            (val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            "Email không hợp lệ"
        ),
});