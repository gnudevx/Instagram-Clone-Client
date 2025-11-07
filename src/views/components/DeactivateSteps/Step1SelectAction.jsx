import React, { useState } from "react";
import PropTypes from "prop-types";
import style from "./DeactivateAccountFlow.module.css";

const Step1SelectAction = ({ onSelectDeactivate, onSelectDelete, onCancel }) => {
    const [selected, setSelected] = useState("deactivate");

    const handleContinue = () => {
        if (selected === "deactivate") {
            onSelectDeactivate();
        } else {
            onSelectDelete();
            console.log("Selected:", "delete");
        }
    };

    return (
        <div className={style["modal-overlay"]}>
            <div className={style["modal"]}>
                <h2>Deactivating or deleting your Facebook account</h2>
                <p>
                    If you want to take a break from Facebook, you can temporarily deactivate your account.
                    If you want to permanently delete your account, let us know.
                </p>

                <div className={style["option-box"]}>
                    <label className={style["radio-option"]}>
                        <input
                            type="radio"
                            name="account-action"
                            value="deactivate"
                            checked={selected === "deactivate"}
                            onChange={() => setSelected("deactivate")}
                        />
                        <div>
                            <strong>Deactivate account</strong>
                            <p>
                                Deactivating your account is temporary. Your account and main profile will be deactivated
                                and your name and photos will be removed from most things you&apos;ve shared. You&apos;ll
                                be able to continue using Messenger.
                            </p>
                        </div>
                    </label>

                    <label className={style["radio-option"]}>
                        <input
                            type="radio"
                            name="account-action"
                            value="delete"
                            checked={selected === "delete"}
                            onChange={() => setSelected("delete")}
                        />
                        <div>
                            <strong>Delete account</strong>
                            <p>
                                Deleting your account is permanent. When you delete your account, your main profile and
                                everything else you&apos;ve added will be permanently deleted. You won&apos;t be able to
                                retrieve anything you&apos;ve added. All additional profiles, Messenger and all of your
                                messages will also be deleted.
                            </p>
                        </div>
                    </label>
                </div>

                <div className={style["action-buttons"]}>
                    <button onClick={onCancel} className={style["btn-gray"]}>
                        Cancel
                    </button>
                    <button onClick={handleContinue} className={style["btn-blue"]}>
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

Step1SelectAction.propTypes = {
    onSelectDeactivate: PropTypes.func.isRequired,
    onSelectDelete: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
};

export default Step1SelectAction;
