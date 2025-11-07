import { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';
import { validateName, validateUsername, formatVietnameseName, editProfileSchema } from '@/models/EditProfile/EditProfileModel';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
// import axios from "axios";
import axiosClient from './../../services/axiosClient';
export const useEditProfileViewModel = () => {
    const [form, setForm] = useState({ bio: '', });
    // const userId = "68a657a5a5f58c7103346744"; // test cứng trước
    useEffect(() => {
        // console.log("useEffect triggered with userId:", userId); // thêm dòng này
        const fetchUser = async () => {
            try {
                const res = await axiosClient.get(`http://localhost:5000/api/users/profile`);
                console.log("Response from API:", res.user, res.user.avatarUrl);
                setForm(res.user);
            } catch (err) {
                console.error("Lỗi khi fetch user:", err);
            }
        };
        fetchUser();
    }, []);
    const [isComposing, setIsComposing] = useState(false);
    const [showDeactivateFlow, setDeactivateAccountFlow] = useState(false);
    const fileInputRef = useRef(null);
    const [preview, setPreview] = useState("/default-avatar.png");
    const isTestingEmail = true;
    // Hàm xử lý sự kiện khi người dùng nhập liệu vào các trường thông tin
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if ((name === 'fullname' || name === 'username') && isComposing) return;

        setForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };
    // Hàm xử lý sự kiện khi người dùng blur trường tên, username hoặc email
    const handleBlur = (e) => {
        const { name, value } = e.target;
        const trimmed = value.trim();

        if (name === 'fullname') {
            const error = validateName(trimmed);
            if (error) return toast.error(error);
            const formatted = formatVietnameseName(trimmed);
            setForm(prev => ({ ...prev, name: formatted }));
        } else if (name === 'username') {
            const error = validateUsername(trimmed);
            toast.dismiss();
            if (error) return toast.error(error);
        } else if (name === 'email') {
            const test = editProfileSchema.safeParse({ email: trimmed });
            toast.dismiss();
            if (!test.success) {
                return toast.error('Email không đúng');
            }
        }
    };
    // Hàm xử lý sự kiện khi người dùng blur trường số điện thoại
    const handlePhoneBlur = (value) => {
        const fixed = value.startsWith('+') ? value : '+' + value;
        const phoneNumber = parsePhoneNumberFromString(fixed);
        if (!phoneNumber || !phoneNumber.isValid()) {
            alert('Số điện thoại không hợp lệ. Vui lòng kiểm tra lại!');
        } else {
            setForm(prev => ({ ...prev, phoneNumber: phoneNumber.number }));
        }
    };

    // Hàm xử lý sự kiện khi người dùng nhập liệu vào các trường thông tin
    const handleSubmit = async (e) => {
        e.preventDefault();
        toast.dismiss();

        if (isTestingEmail) {
            const test = editProfileSchema.safeParse(form);
            if (!test.success) {
                return toast.error("Email không đúng" || "Lỗi không xác định");
            }
        }

        const nameError = validateName(form.fullname);
        const usernameError = validateUsername(form.username);
        if (nameError) return toast.error(nameError);
        if (usernameError) return toast.error(usernameError);
        console.log("Form submitted:", form);
        try {
            const res = await axiosClient.put(
                `http://localhost:5000/api/users/accounts/edit`, // userId lấy từ login hoặc context
                form
            );
            console.log("Server trả về:", res)
            toast.success("Đã thay đổi thông tin!");
            console.log("Server trả về:", res.user);
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Cập nhật thất bại");
        }
    };
    // Hàm xử lý sự kiện khi người dùng chọn file ảnh đại diện
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            console.error("Please select an image file.");
            return;
        }
        const tempUrl = URL.createObjectURL(file);
        setPreview(tempUrl);

        const formData = new FormData();
        formData.append("avatar", file);

        try {
            const res = await axiosClient.put(
                "http://localhost:5000/api/users/upload-avatar",
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            if (res?.imageUrl) {
                console.log("Server trả về2:", res.imageUrl);
                setPreview(res.imageUrl);
                setForm((prev) => ({
                    ...prev,
                    avatarUrl: res.imageUrl
                }));
            }
        } catch (err) {
            console.error("Upload error:", err.response?.data || err.message);
        }
    };

    // Hàm xử lý sự kiện khi người dùng click vào nút thay đổi ảnh đại diện
    const handleClickChange = (e) => {
        e.preventDefault();
        fileInputRef.current?.click();
    };
    // Trả về các giá trị và hàm để sử dụng trong component
    return {
        form,
        setForm,
        isComposing,
        setIsComposing,
        showDeactivateFlow,
        setDeactivateAccountFlow,
        fileInputRef,
        handleChange,
        handleBlur,
        handlePhoneBlur,
        handleSubmit,
        handleFileChange,
        handleClickChange,
        preview,
    };
};
