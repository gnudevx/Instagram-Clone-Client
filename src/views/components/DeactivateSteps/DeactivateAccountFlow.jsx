// components/DeactivateAccountFlow.jsx
import React, { useState } from 'react';
import Step1SelectAction from './Step1SelectAction';
import Step2PasswordConfirm from './Step2PasswordConfirm';
// import Step3SelectReason from './Step3SelectReason';
import Step4FinalConfirm from './Step4FinalConfirm';
// import StepDeleteReason from './StepSelectReason';
// import StepSelectReason from './StepSelectReason';
import Step3SelectReason from './Step3SelectReason';
import PropTypes from 'prop-types';

const DeactivateAccountFlow = ({ onClose }) => {
    const deactivateReasons = [
        "Just need a break.",
        "Too many ads.",
        "Want to remove something.",
        "Privacy concerns.",
        "Created a second account.",
        "Trouble getting started.",
        "Too busy/too distracting.",
        "Concerned about my data.",
        "Can't find people to follow.",
        "Something else."
    ];

    const deleteReasons = [
        "Want to remove something.",
        "Can't find people to follow.",
        "Privacy concerns.",
        "Created a second account.",
        "Too many ads.",
        "Trouble getting started.",
        "Concerned about my data.",
        "Too busy/too distracting.",
        "Something else."
    ];

    const [flowType, setFlowType] = useState(null);
    const [step, setStep] = useState(1);
    const [reason, setReason] = useState("");
    const handleSelectDeactivate = () => {
        setStep(2); // đến trang nhập mật khẩu
        setFlowType("deactivate");
    };

    const handleSelectDelete = () => {
        setStep(2); // đến trang chọn lý do xoá
        setFlowType("delete");
    };

    const next = () => setStep((prev) => prev + 1);
    const back = () => setStep((prev) => prev - 1);

    return (
        <>
            {step === 1 && (
                <Step1SelectAction
                    onSelectDeactivate={handleSelectDeactivate}
                    onSelectDelete={handleSelectDelete}
                    onCancel={onClose}
                />
            )}

            {/* DEACTIVATE FLOW */}
            {flowType === "deactivate" && step === 2 && (
                <Step2PasswordConfirm onNext={next} onBack={() => setStep(1)} onClose={onClose} />
            )}
            {flowType === "deactivate" && step === 3 && (
                <Step3SelectReason
                    title="Deactivating your Instagram account"
                    description="Deactivating your account is temporary, and it means your profile will be hidden on Instagram until you reactivate it through Accounts Center or by logging into your Instagram account."
                    reasons={deactivateReasons}
                    onNext={(selected) => {
                        setReason(selected);
                        next();
                    }}
                    onBack={back}
                    onClose={onClose}
                />
            )}
            {flowType === "deactivate" && step === 4 && (
                <Step4FinalConfirm onBack={back} onClose={onClose} reason={reason} flowType="deactivate" />
            )}

            {/* DELETE FLOW */}
            {flowType === "delete" && step === 2 && (
                <Step2PasswordConfirm onNext={next} onBack={() => setStep(1)} onClose={onClose} />
            )}
            {flowType === "delete" && step === 3 && (
                <Step3SelectReason
                    title="Deleting your Instagram account"
                    description="We’re sorry to see you go. We’d like to know why you’re deleting your account as we may be able to help with common issues."
                    reasons={deleteReasons}
                    onNext={(selected) => {
                        setReason(selected);
                        // Xử lý xoá tài khoản nếu cần
                    }}
                    onBack={() => setStep(2)}
                    onClose={onClose}
                    flowType="delete"
                />
            )}
        </>
    );
};

DeactivateAccountFlow.propTypes = {
    // onBack: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
};

export default DeactivateAccountFlow;
