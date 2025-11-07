import React, { useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './FormInput.module.css';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

/**
 * @component FormInput
 * Dùng để hiển thị các input field ở Login, Register.
 *
 * @param {String} label - tên của input field.
 * @param {String} id - id của input field.
 * @param {String} type - type của input field.
 * @param {String} name - name của input field.
 *
 * @param {Function} register - hàm kiểm tra dữ liệu của react-hook-form.
 * @param {Object} error - lỗi khi kiểm tra ko hợp lệ.
 *
 */
const FormInput = ({ label, id, type = 'text', name, register, error }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  // Show/Hidden password khi Click.
  const toggleShowPassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  //Kiểm tra nếu showPassword = true thì hiển thị password, ngược lại ẩn.
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  return (
    <>
      {/* Hiển thị lỗi (Nếu có) */}
      {error && <p className={styles['auth-page__error']}>{error.message}</p>}

      {/* Input field */}
      <div className={styles['auth-page__input-group']}>
        <input type={inputType} id={id} placeholder="" {...register(name)} />
        <label htmlFor={id}>{label}</label>

        {/* Icon của phần password */}
        {isPassword && (
          <span onClick={toggleShowPassword} className={styles['auth-page__showPassword']}>
            {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </span>
        )}
      </div>
    </>
  );
};
FormInput.propTypes = {
  label: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  register: PropTypes.func.isRequired,
  error: PropTypes.object,
};

export default FormInput;
