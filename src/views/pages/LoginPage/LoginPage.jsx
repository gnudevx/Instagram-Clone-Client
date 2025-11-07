import { Link } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout/AuthLayout';
import styles from './LoginPage.module.css';
import FormInput from '@/views/components/FormInput/FormInput';
import loginImage from '@/assets/image_login.webp';
import { useAuthViewModel } from '@/viewmodels/useAuthViewModel';
import { loginSchema } from '@/models/loginSchema';

/**
 * @component LoginPage
 * Trang đăng nhập.
 *
 * @param {Function} register - Dùng để gắn các input field vào react-hook-form để check.
 * @param {Function} handleSubmit - Dùng để xử lý khi người dùng ấn Submit -> Nếu thỏa thì cho submit >< Ko thì báo lỗi.
 * @param {Object} errors - Chứa các lỗi khi kiểm tra điều kiện từng input field.
 * @param {Function} onSubmit - Hàm thực thi logic gọi tới API Login để đăng ký tài khoản.
 */
const LoginPage = () => {
  const { register, handleSubmit, errors, onSubmit } = useAuthViewModel('login', loginSchema);

  return (
    <>
      <AuthLayout image={loginImage}>
        <div className={styles['auth-page__right']}>
          {/* Form đăng nhập */}
          <div className={styles['auth-page__card']}>
            <h1 className={styles['auth-page__title']}>Instagram</h1>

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

              <button type="submit" aria-label="Log in">
                Log in
              </button>

              <div className={styles['auth-page__divider']}>
                <div className={styles.line}></div>
                <span>OR</span>
                <div className={styles.line}></div>
              </div>
              {/* Login with Facebook */}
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

              <Link to="/forgot-password" className={styles['auth-page__forgot']}>
                Forgot password?
              </Link>
            </form>
          </div>

          <div className={styles['auth-page__card-alt']}>
            <p>
              Don&apos;t have an account?
              <Link to="/register" className={styles['auth-page__link']}>
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </AuthLayout>
    </>
  );
};

export default LoginPage;
