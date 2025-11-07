import React from "react";
import PropTypes from 'prop-types';
import style from './DeactivateAccountFlow.module.css';
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
// import { useEffect } from 'react';
const Step4FinalConfirm = ({ reason, onBack, flowType }) => {
    // useEffect(() => {
    //     console.log("Final reason:", reason); // ✅ in ra lý do cuối
    // }, [reason]);
    const navigate = useNavigate();
    const handleDeactivate = () => {
        console.log({ reason, flowType });
        toast.dismiss();
        toast.info("Account has been deactivated temporarily.");
        setTimeout(() => {
            toast.dismiss();
            navigate('/login');
        }, 1000);
    };

    return (
        <div className={style["modal-overlay"]}>
            <div className={style["modal"]}>
                <h2>Confirm temporary account and profile deactivation</h2>
                <p>
                    You&apos;re about to temporarily deactivate your Instagram account and associated Threads profile.
                    You can reactivate your Instagram account and associated Threads profile at any time through Accounts Center or by logging into your Instagram account.
                </p>
                <div className={style["action-buttons"]}>
                    <button onClick={onBack} className={style["btn-gray"]}>Cancel</button>
                    <button onClick={handleDeactivate} className={style["btn-blue-warning"]}>Deactivate account</button>
                </div>
            </div>
        </div>
    );
};

Step4FinalConfirm.propTypes = {
    onBack: PropTypes.func.isRequired,
    reason: PropTypes.string.isRequired,
    flowType: PropTypes.string.isRequired, // "deactivate" or "delete"
};

export default Step4FinalConfirm;
