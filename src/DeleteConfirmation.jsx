import React from "react";
import "./DeleteConfirmation.css";

const DeleteConfirmation = ({ message, onConfirm, onCancel }) => {
  return (
    <div className="confirmation-overlay">
      <div className="confirmation-dialog">
        <p>{message}</p>
        <div className="confirmation-actions">
          <button className="confirm-button" onClick={onConfirm}>
            Xác nhận
          </button>
          <button className="cancel-button" onClick={onCancel}>
            Hủy bỏ
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
