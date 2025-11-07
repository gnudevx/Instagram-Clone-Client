import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import './OtpModal.css'; // CSS riêng cho modal

export default function OtpModal({
    email,
    onClose,
    onConfirm,   // (otp) => void
    loading,
    error,
    onResend
}) {
    const [otp, setOtp] = useState('');
    const [countdown, setCountdown] = useState(60);

    useEffect(() => {
        if (countdown === 0) return;
        const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [countdown]);

    // JSX của modal
    const modalContent = (
        <div className="otp-modal-overlay">
            <div className="otp-modal">
                <button className="otp-modal__close" onClick={onClose}>×</button>
                <h2 className="otp-modal__title">Enter verification code</h2>
                <p className="otp-modal__subtitle">
                    We sent a code to <strong>{email}</strong>
                </p>

                <input
                    className="otp-modal__input"
                    placeholder="Code"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                />
                {error && <div className="otp-modal__error">{error}</div>}

                <div className="otp-modal__resend">
                    {countdown > 0
                        ? `Resend in 0:${countdown.toString().padStart(2, '0')}`
                        : <button onClick={() => { setCountdown(60); onResend(); }}>
                            Get a new code
                        </button>
                    }
                </div>

                <button
                    className="otp-modal__btn"
                    onClick={() => onConfirm(otp)}
                    disabled={loading}
                >
                    {loading ? 'Verifying…' : 'Continue'}
                </button>
            </div>
        </div>
    );

    // Render modal vào body bằng portal
    return ReactDOM.createPortal(modalContent, document.body);
}
