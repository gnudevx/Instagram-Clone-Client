import React, { useState } from "react";
import PropTypes from 'prop-types';
import style from './DeactivateAccountFlow.module.css';
import { AiOutlineClose } from "react-icons/ai";      // Thay cho X (close)
import { FiChevronLeft } from "react-icons/fi";
const Step2PasswordConfirm = ({ onNext, onBack, onClose }) => {
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const [shake, setShake] = useState(false);
    // const [showPassword, setShowPassword] = useState(false);
    const handleContinue = () => {
        if (password !== "1") {
            setError(true);
            setShake(true);
            setTimeout(() => setShake(false), 500); // Reset shake
        } else {
            onNext();
        }
    };

    return (
        <div className={style["modal-overlay"]}>
            <div className={`${style["modal"]} ${style["modal--narrow"]} ${shake ? style["shake"] : ""}`}>
                <div className={style["modal-header-centered"]}>
                    <button onClick={onBack} className={style["back-btn"]}>
                        <FiChevronLeft size={25} />
                    </button>
                    <h2>Re-enter your password</h2>
                    <button onClick={onClose} className={style["close-btn"]}>
                        <AiOutlineClose size={20} />
                    </button>
                </div>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError(false);
                    }}
                    className={error ? style["input-error"] : ""}
                />
                {error && (
                    <p className={style["error-text"]}>
                        The password you entered is incorrect. Try again.
                    </p>
                )}
                <div className={style["footer"]}>
                    <a href="#">Forgot password?</a>
                </div>
                <div className={style["action-buttons"]}>
                    <button onClick={onBack} className={style["btn-gray"]}>Cancel</button>
                    <button onClick={handleContinue} className={style["btn-blue"]}>Continue</button>
                </div>
            </div>
        </div>
    );
};

Step2PasswordConfirm.propTypes = {
    onNext: PropTypes.func.isRequired,
    onBack: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
};

export default Step2PasswordConfirm;
