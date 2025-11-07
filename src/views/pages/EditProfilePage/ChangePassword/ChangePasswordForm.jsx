// ChangePasswordForm.jsx
import { useState } from 'react';
import OtpModal from '../../../components/OtpModal/OtpModal';
import styles from './ChangePasswordForm.module.css';
import { useChangePasswordViewModel } from '@/viewmodels/EditProfileViewModel/ChangePasswordViewModel';

export default function ChangePasswordForm() {
    const {
        form,
        setForm,
        errors,
        modalOpen,
        otpLoading,
        otpError,
        handleSendCode,
        handleConfirmOtp,
        setModalOpen
    } = useChangePasswordViewModel();

    // showPassword state per field
    const [showPassword, setShowPassword] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    const toggleShow = (field) => {
        setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));
    };

    return (
        <div className={styles["edit-profile__form-container"]}>
            <form className={styles["edit-profile__form"]} onSubmit={handleSendCode}>
                <h2 className={styles["change-password__title"]}>Change password</h2>
                <p className={styles["change-password__subtitle"]}>Password must be at least 8 characters.</p>

                {['currentPassword', 'newPassword', 'confirmPassword'].map((field, i) => (
                    <div className={styles["edit-profile__field"]} key={i}>
                        <div className={styles["edit-profile__label-col"]}>
                            <label htmlFor={field}>{field.replace(/([A-Z])/g, ' $1')}</label>
                        </div>
                        <div className={styles["edit-profile__input-col"]}>
                            <input
                                id={field}
                                type={showPassword[field] ? 'text' : 'password'}
                                name={field}
                                value={form[field] || ''}
                                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                                className={styles["password-input"]}
                                autoComplete={field === 'currentPassword' ? 'current-password' : 'new-password'}
                                aria-describedby={errors[field] ? `${field}-error` : undefined}
                            />

                            {/* Chỉ hiện icon khi input có giá trị */}
                            {form[field] && (
                                <button
                                    type="button"
                                    onClick={() => toggleShow(field)}
                                    aria-pressed={showPassword[field]}
                                    aria-label={showPassword[field] ? `Hide ${field}` : `Show ${field}`}
                                    className={styles["toggle-visibility"]}
                                >
                                    {showPassword[field] ? (
                                        // eye-off SVG
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <path d="M17.94 17.94C16.17 19.11 14.13 19.84 12 19.84C7 19.84 3 15.84 3 10.84C3 9.025 3.49 7.292 4.36 5.74" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M1 1L23 23" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9.88 9.88C9.496 10.44 9.25 11.08 9.17 11.76C9.17 13.775 10.985 15.59 13 15.59C13.68 15.59 14.32 15.344 14.88 14.96" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ) : (
                                        // eye SVG
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <path d="M1 12C1 12 5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    )}
                                </button>
                            )}

                            {errors[field] && (
                                <div id={`${field}-error`} className={styles["field-error"]}>
                                    <span className={styles["field-error-star"]}> *</span>
                                    {errors[field]}
                                </div>
                            )}
                        </div>

                    </div>
                ))}

                <div className={styles["edit-profile__buttons"]}>
                    <button type="submit" className={styles["edit-profile__btn-submit"]}>Send code</button>
                </div>
            </form>

            {modalOpen && (
                <OtpModal
                    email="email"
                    onClose={() => setModalOpen(false)}
                    onResend={() => { }}
                    onConfirm={handleConfirmOtp}
                    loading={otpLoading}
                    error={otpError}
                />
            )}
        </div>
    );
}
