import React from "react";
import "./EmployeeList.css";

// Thêm prop onDelete để xử lý sự kiện xóa
const EmployeeList = ({ employees, onEdit, onDelete }) => {
  return (
    <div className="employee-list-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ và Tên</th>
            <th>Email</th>
            <th>Chức vụ</th>
            <th>Phòng ban</th>
            <th>Ngày bắt đầu</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.fullName}</td>
              <td>{employee.email}</td>
              <td>{employee.position}</td>
              <td>{employee.department}</td>
              <td>{employee.startDate}</td>
              <td>
                <button
                  className="edit-button"
                  onClick={() => onEdit(employee)}
                >
                  Sửa
                </button>
                {/* Thêm nút Xóa, truyền toàn bộ đối tượng employee */}
                <button
                  className="delete-button" // Thêm class mới để style
                  onClick={() => onDelete(employee)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
