// File: EditProfileForm.jsx
// import React, { useState, useRef } from 'react';
// import { inputName } from '@/constants/inputName';
// import clsx from 'clsx';
import 'react-phone-input-2/lib/style.css';
import PhoneInput from 'react-phone-input-2';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import logo from '../../../../assets/images/logo.jpg';
import styles from './EditProfileForm.module.css';
// import { Toaster, toast } from 'sonner';
// import { MAX_LENGTH, MAX_WORD } from '@/constants/Validation';
import DeactivateAccountFlow from '@/views/components/DeactivateSteps/DeactivateAccountFlow';
import { useEditProfileViewModel } from '@/viewmodels/EditProfileViewModel/EditProfileViewModel';
import { handleCompositionStart, handleCompositionEnd } from '@/utils/handleComposition';
// import { defaultForm } from '@/models/EditProfile/EditProfileModel';
const EditProfileForm = () => {
  const {
    form,
    setForm,
    handleChange,
    handleBlur,
    handleSubmit,
    fileInputRef,
    handleFileChange,
    handleClickChange,
    showDeactivateFlow,
    setDeactivateAccountFlow,
  } = useEditProfileViewModel();
  return (
    <div className={styles['edit-profile__form-container']}>
      <form onSubmit={handleSubmit} className={styles['edit-profile__form']}>
        <div className={styles['edit-profile__form-header']}>
          <img
            src={form.avatarUrl || logo}
            onError={(e) => { e.target.src = logo }}
            className={styles['edit-profile__avatar']}
            alt="avatar"
          />
          <div>
            <div className={styles['edit-profile__username']}>{form.username}</div>
            <div>
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                ref={fileInputRef}
                onChange={(event) => handleFileChange(event)}
              />
              {/* Link này khi click sẽ mở folder chọn ảnh */}
              <a
                href="#"
                className={styles['edit-profile__link']}
                onClick={(event) => handleClickChange(event)}
              >
                Change profile photo
              </a>
            </div>
          </div>
        </div>

        <div className={styles["edit-profile__field"]}>
          <div className={styles["edit-profile__label-col"]}>
            <div className={styles["label-wrapper"]}>
              <label htmlFor="name">
                Name <span className={styles["required-star"]}>*</span>
              </label>
            </div>
          </div>
          <div className={styles["edit-profile__input-col"]}>
            <input id="name" name="fullname" value={form.fullname} onChange={handleChange} onBlur={handleBlur} onCompositionStart={handleCompositionStart}
              onCompositionEnd={handleCompositionEnd} />
            <div className={styles["edit-profile__caption"]}>
              <p>Help people discover your account by using the name you&apos;re known by: either your full name, nickname, or business name.</p>
              <p>You can only change your name twice within 14 days.</p>
            </div>
          </div>
        </div>

        <div className={styles["edit-profile__field"]}>
          <div className={styles["edit-profile__label-col"]}>
            <label htmlFor="username">Username <span className={styles["required-star"]}>*</span> </label>
          </div>
          <div className={styles["edit-profile__input-col"]}>
            <input id="username" name="username" value={form.username} onChange={handleChange} onBlur={handleBlur} />
            <div className={styles["edit-profile__caption"]}>
              <p>In most cases, you’ll be able to change your username back to {form.username} for another 14 days. <a href="#" className={styles["edit-profile__Learnmore"]}>learn more</a></p>
            </div>
          </div>
        </div>

        <div className={styles['edit-profile__field']}>
          <div className={styles['edit-profile__label-col']}>
            <label htmlFor="website">Website</label>
          </div>
          <div className={styles['edit-profile__input-col']}>
            <input
              id="website"
              name="website"
              value={form.website}
              disabled
              placeholder="Website editing only on mobile"
            />
            <div className={styles['edit-profile__caption']}>
              Editing your links is only available on mobile. Visit the Instagram app and edit your
              profile to change the websites in your bio.
            </div>
          </div>
        </div>

        <div className={styles['edit-profile__field']}>
          <div className={styles['edit-profile__label-col']}>
            <label htmlFor="bio">Bio</label>
          </div>
          <div className={styles['edit-profile__input-col']}>
            <textarea
              id="bio"
              name="bio"
              maxLength="150"
              value={form.bio}
              onChange={handleChange}
            ></textarea>
            <div className={styles['edit-profile__caption']}>{form.bio.length} / 150</div>
          </div>
        </div>

        <div className={styles['edit-profile__field']}>
          <div className={styles['edit-profile__label-col']}></div>
          <div className={styles['edit-profile__input-col']}>
            <div className={styles['edit-profile__section-title-info']}>Personal information</div>
            <div className={styles['edit-profile__caption']}>
              Provide your personal information, even if the account is used for a business, a pet
              or something else. This won’t be a part of your public profile.
            </div>
          </div>
        </div>

        <div className={styles["edit-profile__field"]}>
          <div className={styles["edit-profile__label-col"]}>
            <label htmlFor="email">Email <span className={styles["required-star"]}>*</span> </label>
          </div>
          <div className={styles['edit-profile__input-col']}>
            <input id="email" name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} />
          </div>
        </div>

        <div className={styles['edit-profile__field']}>
          <div className={styles['edit-profile__label-col']}>
            <label htmlFor="phone">Phone number</label>
          </div>
          <div className={styles['edit-profile__input-col']}>
            <PhoneInput
              country={'vn'}
              value={form.phoneNumber}
              onChange={(value, country) => {
                // Tự thêm lại mã quốc gia nếu bị người dùng xóa
                const dialCode = country?.dialCode || '';
                let newValue = value;

                if (!value.startsWith(dialCode)) {
                  newValue = dialCode + value.replace(/[^0-9]/g, ''); // chỉ giữ số
                }

                setForm({ ...form, phoneNumber: newValue });
              }}
              inputProps={{
                name: 'phoneNumber',
                required: true,
                id: 'phone',
                autoFocus: false,
                onBlur: (e) => {
                  const current = e.target.value;

                  // Thêm lại dấu +
                  let fixed = current.startsWith('+') ? current : '+' + current;

                  // Kiểm tra số điện thoại hợp lệ
                  const phoneNumber = parsePhoneNumberFromString(fixed);

                  if (!phoneNumber || !phoneNumber.isValid()) {
                    alert('Số điện thoại không hợp lệ. Vui lòng kiểm tra lại!');
                    // Bạn có thể hiển thị lỗi hoặc giữ nguyên
                  } else {
                    // Chuẩn hoá định dạng (nếu cần): +84 389355133
                    const formatted = phoneNumber.number; // E.164 format: +84389355133
                    setForm((prev) => ({
                      ...prev,
                      phoneNumber: formatted,
                    }));
                  }
                },
              }}
              enableSearch
              inputStyle={{
                width: '100%',
                height: '36px',
                fontSize: '14px',
                border: '1px solid var(--color-border)',
                borderRadius: '4px',
                paddingLeft: '48px',
              }}
              buttonStyle={{
                border: '1px solid var(--color-border)',
                borderTopLeftRadius: '4px',
                borderBottomLeftRadius: '4px',
              }}
            />
          </div>
        </div>

        <div className={styles["edit-profile__field"]}>
          <div className={styles["edit-profile__label-col"]}>
            <label htmlFor="gender">Gender <span className={styles["required-star"]}>*</span> </label>
          </div>
          <div className={styles['edit-profile__input-col']}>
            <select id="gender" name="gender" value={form.gender} onChange={handleChange}>
              <option>Prefer not to say</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
        </div>

        <div className={styles['edit-profile__field']}>
          <div className={styles['edit-profile__label-col']}>
            <label htmlFor="showSuggestions">Show account suggestions on profiles</label>
          </div>
          <div className={styles['edit-profile__input-col']}>
            <div className={styles['edit-profile__checkbox']}>
              <input
                type="checkbox"
                id="showSuggestions"
                name="showSuggestions"
                checked={form.showSuggestions}
                onChange={handleChange}
              />
              <span className={styles['edit-profile__checkbox-span']}>
                Choose whether people can see similar account suggestions on your profile, and
                whether your account can be suggested on other profiles. <a href="#">[?]</a>
              </span>
            </div>
          </div>
        </div>

        <div className={styles["edit-profile__buttons"]}>
          <button type="submit" className={styles["edit-profile__btn-submit"]} onClick={(event) => handleSubmit(event)}>Submit</button>
          <button type="button" onClick={() => setDeactivateAccountFlow(true)} className={styles["edit-profile__btn-link"]}>Temporarily deactivate my account</button>
        </div>
      </form>
      {showDeactivateFlow && (
        <div className={styles["edit-profile__deactivate-flow"]}>
          <DeactivateAccountFlow onClose={() => setDeactivateAccountFlow(false)} />
        </div>
      )}
    </div>
  );
};

export default EditProfileForm;
