import React from "react";
import "./DeleteConfirmation.css"; // Import file CSS riêng cho hộp thoại xác nhận

// Component nhận các props:
// - message: Nội dung tin nhắn xác nhận sẽ hiển thị
// - onConfirm: Hàm được gọi khi người dùng nhấn nút "Xác nhận"
// - onCancel: Hàm được gọi khi người dùng nhấn nút "Hủy bỏ"
const DeleteConfirmation = ({ message, onConfirm, onCancel }) => {
  return (
    <div className="confirmation-overlay">
      {" "}
      {/* Lớp phủ toàn màn hình */}
      <div className="confirmation-dialog">
        {" "}
        {/* Hộp thoại xác nhận */}
        <p>{message}</p> {/* Hiển thị tin nhắn xác nhận */}
        <div className="confirmation-actions">
          {" "}
          {/* Chứa các nút thao tác */}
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
