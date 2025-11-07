import { AiOutlineLoading, AiOutlineSearch } from 'react-icons/ai';
import styles from './SearchInput.module.css';
import { IoIosCloseCircle } from 'react-icons/io';
import { useInputViewModel } from '@/viewmodels/useInputViewModel';
import PropTypes from 'prop-types';
export const SearchInput = ({ onFocus, className, hideLeadingIcon }) => {
  const {
    isFocused,
    inputValue,
    handleChangeInput,
    handleClickClose,
    showClose,
    inputRef,
    debouncedValue,
  } = useInputViewModel();
  return (
    <div className={`${styles['searchLayout__header-search']} ${className || ''}`}>
      {!hideLeadingIcon && !isFocused && inputValue.length === 0 && <AiOutlineSearch size={20} />}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search"
        onChange={handleChangeInput}
        value={inputValue}
        onFocus={onFocus}
      />
      {debouncedValue.length > 0 && !showClose && (
        <AiOutlineLoading className={styles['searchLayout__header-loading']} />
      )}

      {inputValue.length > 0 && showClose && (
        <IoIosCloseCircle
          className={styles['searchLayout__header-close']}
          onClick={handleClickClose}
        />
      )}
    </div>
  );
};
SearchInput.propTypes = {
  onFocus: PropTypes.func,
  className: PropTypes.string,
  hideLeadingIcon: PropTypes.bool,
};