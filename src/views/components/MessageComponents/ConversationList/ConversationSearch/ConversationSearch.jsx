import React from 'react';
import styles from './ConversationSearch.module.css';
// import { CiSearch } from "react-icons/ci";
import PropTypes from 'prop-types';
import { IoIosArrowBack } from "react-icons/io";
import { SearchInput } from '@/views/components/SearchInput/SearchInput';
export default function ConversationSearch({ isComposing, onBack, onFocusSearch }) {
    return (
        <div className={styles["conversation-search"]}>
            {isComposing ? (
                <div className={styles["conversation-search__composing"]}>
                    <div className={styles["conversation-search__icon-back"]}>
                        <IoIosArrowBack size={30} onClick={onBack} />
                    </div>
                    <SearchInput
                        onFocus={onFocusSearch}
                        className={`${styles["conversation-search__input"]}`}
                        hideLeadingIcon={true}
                    />
                </div>
            ) : (
                <div className={styles["conversation-search__input-wrapper"]}>
                    <SearchInput
                        onFocus={onFocusSearch}
                        className={`${styles["conversation-search__input"]} ${styles["conversation-search__input--with-icon"]}`}
                    />
                    {/* <SearchInput /> */}
                </div>
            )}
        </div>
    );
}
ConversationSearch.propTypes = {
    isComposing: PropTypes.bool.isRequired, // Ensure isComposing is a boolean
    onBack: PropTypes.func.isRequired, // Ensure onBack is a function
    onFocusSearch: PropTypes.func.isRequired, // Ensure onFocusSearch is a function
};
