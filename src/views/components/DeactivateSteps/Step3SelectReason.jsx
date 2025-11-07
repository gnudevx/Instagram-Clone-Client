import React, { useState } from "react";
import PropTypes from "prop-types";
import style from "./DeactivateAccountFlow.module.css";
import { AiOutlineClose } from "react-icons/ai";      // Thay cho X (close)
import { FiChevronLeft } from "react-icons/fi";

// const reasons = [
//     "Just need a break.",
//     "Too many ads.",
//     "Want to remove something.",
//     "Privacy concerns.",
//     "Created a second account.",
//     "Trouble getting started.",
//     "Too busy/too distracting.",
//     "Concerned about my data.",
//     "Can't find people to follow.",
//     "Something else."
// ];

const StepSelectReason = ({ onNext, onBack, onClose, title, description, reasons }) => {
    const [reason, setReason] = useState(reasons[0]); // 🟡 dùng props.reasons thay vì biến cứng
    const [customReason, setCustomReason] = useState("");
    return (
        <div className={style["modal-overlay"]}>
            <div className={style["modal"]}>
                {/* Header */}
                <div className={style["modal-header-centered"]}>
                    <button onClick={onBack} className={style["back-btn"]}>
                        <FiChevronLeft size={25} />
                    </button>
                    <h2>{title}</h2> {/* ✅ dùng prop title */}
                    <button onClick={() => {
                        onClose();
                    }} className={style["close-btn"]}>
                        <AiOutlineClose size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className={style["modal-body"]}>
                    <p className={style["subtext"]}>
                        {description} {/* ✅ dùng prop description */}
                    </p>
                    <div className={style["reason-list"]}>
                        {reasons.map((r) => (
                            <label key={r} className={style["radio-option"]}>
                                <input
                                    type="radio"
                                    name="reason"
                                    value={r}
                                    checked={reason === r}
                                    onChange={() => setReason(r)}
                                />
                                <span className={style["reason-text"]}>{r}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                {reason === "Something else." && (
                    <label className={style["radio-option"]}>
                        <input
                            type="text"
                            placeholder="Please specify your reason"
                            className={style["custom-reason-input"]}
                            value={customReason}
                            onChange={(e) => setCustomReason(e.target.value)}
                        />
                    </label>
                )}
                <div className={style["modal-footer"]}>
                    <button onClick={onBack} className={style["btn-gray"]}>Cancel</button>
                    <button onClick={() => onNext(reason === "Something else." ? customReason : reason)} className={style["btn-blue"]}>Continue</button>
                </div>
            </div>

        </div>

    );
};

StepSelectReason.propTypes = {
    onNext: PropTypes.func.isRequired,
    onBack: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    reasons: PropTypes.array.isRequired,
};
export default StepSelectReason;
