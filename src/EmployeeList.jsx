import React from "react";
import "./EmployeeList.css"; // Import file CSS riêng cho EmployeeList

// Component EmployeeList nhận vào prop 'employees' (danh sách nhân viên),
// 'onEdit' (hàm xử lý khi nhấn nút sửa), và 'onDelete' (hàm xử lý khi nhấn nút xóa)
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
            <th>Thao tác</th> {/* Cột chứa các nút Sửa/Xóa */}
          </tr>
        </thead>
        <tbody>
          {/* Duyệt qua mảng employees để tạo từng hàng trong bảng */}
          {employees.map((employee) => (
            <tr key={employee.id}>
              {" "}
              {/* Luôn sử dụng 'key' khi lặp qua danh sách */}
              <td>{employee.id}</td>
              <td>{employee.fullName}</td>
              <td>{employee.email}</td>
              <td>{employee.position}</td>
              <td>{employee.department}</td>
              <td>{employee.startDate}</td>
              <td>
                {/* Nút Sửa: khi click sẽ gọi hàm onEdit và truyền đối tượng employee hiện tại */}
                <button
                  className="edit-button"
                  onClick={() => onEdit(employee)}
                >
                  Sửa
                </button>
                {/* Nút Xóa: khi click sẽ gọi hàm onDelete và truyền đối tượng employee hiện tại */}
                <button
                  className="delete-button"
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
