import React from "react";
import "./DeleteConfirmation.css"; // Sẽ tạo file CSS này sau

// Component nhận các props:
// - message: Nội dung tin nhắn xác nhận
// - onConfirm: Hàm được gọi khi người dùng xác nhận xóa
// - onCancel: Hàm được gọi khi người dùng hủy bỏ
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
