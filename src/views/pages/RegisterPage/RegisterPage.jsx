import React from 'react';
import AuthLayout from '@/views/layouts/AuthLayout/AuthLayout';
import styles from './RegisterPage.module.css';
import FormInput from '@/views/components/FormInput/FormInput';
import { Link } from 'react-router-dom';
import { useAuthViewModel } from '@/viewmodels/useAuthViewModel';
import { registerSchema } from '@/models/registerSchema';

/**
 * @component RegisterPage
 * Hiển thị trang đăng ký.
 *
 * @param {Function} register - Dùng để gắn các input field vào react-hook-form để check.
 * @param {Function} handleSubmit - Dùng để xử lý khi người dùng ấn Submit -> Nếu thỏa thì cho submit >< Ko thì báo lỗi.
 * @param {Object} errors - Chứa các lỗi khi kiểm tra điều kiện từng input field.
 * @param {Function} onSubmit - Hàm thực thi logic gọi tới API Register để đăng ký tài khoản.
 */
const RegisterPage = () => {
  const { register, handleSubmit, errors, onSubmit } = useAuthViewModel('register', registerSchema);

  return (
    <AuthLayout isSignup={true}>
      {/* Form đăng ký */}
      <div className={styles['auth-page__right']}>
        <div className={styles['auth-page__card']}>
          <h1 className={styles['auth-page__title']}>Instagram</h1>
          <h2 className={styles['auth-page__subTitle']}>
            Sign up to see photos and videos from your friends.
          </h2>
          {/* Nút Login with Facebook */}
          <div className={styles['auth-page__facebookLink']}>
            <Link to="#" className={styles['auth-page__facebook-login']}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <defs>
                  <clipPath id="a">
                    <rect width="16" height="16" />
                  </clipPath>
                </defs>
                <g clipPath="url(#a)">
                  <path d="M8 0C3.6 0 0 3.6 0 8c0 4 2.9 7.3 6.8 7.9v-5.6h-2V8h2V6.2c0-2 1.2-3.1 3-3.1.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.3V8h2.2l-.4 2.3H9.2v5.6C13.1 15.3 16 12 16 8c0-4.4-3.6-8-8-8Z" />
                </g>
              </svg>
              Log in with Facebook
            </Link>
          </div>
          <div className={styles['auth-page__divider']}>
            <div className={styles.line}></div>
            <span>OR</span>
            <div className={styles.line}></div>
          </div>

          {/* Form đăng ký tài khoản */}
          <form className={styles['auth-page__form']} onSubmit={handleSubmit(onSubmit)}>
            <FormInput
              label="Phone number, username, or email"
              id="email"
              type="text"
              name="email"
              register={register}
              error={errors.email}
            />
            <FormInput
              label="Password"
              id="password"
              type="password"
              name="password"
              register={register}
              error={errors.password}
            />
            <FormInput
              label="Full Name"
              id="fullName"
              type="text"
              name="fullname"
              register={register}
              error={errors.fullname}
            />
            <FormInput
              label="Username"
              id="username"
              type="text"
              name="username"
              register={register}
              error={errors.username}
            />
            <div className={styles['auth-page__privacy']}>
              People who use our service may have uploaded your contact information to Instagram.
              <Link to="#">Learn more</Link>
            </div>
            <div className={styles['auth-page__privacy']}>
              By signing up, you agree to our <Link to="#">Terms , Privacy Policy</Link>
              and <Link to="#">Cookies Policy</Link> .
            </div>
            <button type="submit" aria-label="Register">
              Sign up
            </button>
          </form>
        </div>
        {/* Nút chuyển trang sang Login */}
        <div className={styles['auth-page__card-alt']}>
          <p>
            Have an account?
            <Link to="/login" className={styles['auth-page__link']}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
