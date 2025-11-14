import React from 'react';

const ConfirmationBox = ({ message, onConfirm, onCancel }) => {
    return (
        <div className="confirmation-overlay">
            <div className="confirmation-box">
                <p>{message}</p>
                <div className="confirmation-actions">
                    <button className="btn-confirm" onClick={onConfirm}>Yes</button>
                    <button className="btn-cancel" onClick={onCancel}>No</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationBox;
