import React, { useState, useEffect } from "react";
import "./EmployeeForm.css";

const EmployeeForm = ({
  onAddEmployee,
  currentEmployee,
  onUpdateEmployee,
  onCancelEdit,
}) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [startDate, setStartDate] = useState("");

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (currentEmployee) {
      setFullName(currentEmployee.fullName);
      setEmail(currentEmployee.email);
      setPosition(currentEmployee.position);
      setDepartment(currentEmployee.department);
      setStartDate(currentEmployee.startDate);
      setErrors({});
    } else {
      setFullName("");
      setEmail("");
      setPosition("");
      setDepartment("");
      setStartDate("");
      setErrors({});
    }
  }, [currentEmployee]);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Cập nhật hàm validateDate để kiểm tra ngày không lớn hơn ngày hiện tại
  const validateDate = (dateString) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateString)) return false;

    const inputDate = new Date(dateString);
    const today = new Date();
    // Đặt giờ, phút, giây, mili giây về 0 để chỉ so sánh ngày
    today.setHours(0, 0, 0, 0);
    inputDate.setHours(0, 0, 0, 0);

    const [year, month, day] = dateString.split("-").map(Number);
    // Kiểm tra tính hợp lệ của ngày tháng và không lớn hơn ngày hiện tại
    return (
      inputDate.getFullYear() === year &&
      inputDate.getMonth() + 1 === month &&
      inputDate.getDate() === day &&
      inputDate <= today
    ); // Thêm điều kiện này
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!fullName.trim()) newErrors.fullName = "Họ và Tên không được để trống.";
    if (!email.trim()) newErrors.email = "Email không được để trống.";
    if (!position.trim()) newErrors.position = "Vị trí không được để trống.";
    if (!department.trim())
      newErrors.department = "Phòng ban không được để trống.";
    if (!startDate.trim()) {
      newErrors.startDate = "Ngày vào làm không được để trống.";
    } else if (!validateDate(startDate)) {
      // Gọi validateDate riêng để kiểm tra nếu trống thì không cần kiểm tra định dạng
      // Nếu validateDate trả về false, có thể do định dạng sai hoặc ngày lớn hơn hiện tại
      const inputDate = new Date(startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      inputDate.setHours(0, 0, 0, 0);

      const regex = /^\d{4}-\d{2}-\d{2}$/;
      if (!regex.test(startDate) || isNaN(inputDate.getTime())) {
        newErrors.startDate = "Ngày vào làm không hợp lệ (ví dụ: YYYY-MM-DD).";
      } else if (inputDate > today) {
        newErrors.startDate = "Ngày vào làm không được lớn hơn ngày hiện tại.";
      }
    }

    if (email.trim() && !validateEmail(email)) {
      newErrors.email = "Email không đúng định dạng.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const employeeData = {
      fullName,
      email,
      position,
      department,
      startDate,
    };

    if (currentEmployee) {
      onUpdateEmployee({ ...employeeData, id: currentEmployee.id });
    } else {
      onAddEmployee(employeeData);
    }

    if (!currentEmployee) {
      setFullName("");
      setEmail("");
      setPosition("");
      setDepartment("");
      setStartDate("");
    }
  };

  return (
    <div className="employee-form-container">
      <h2>
        {currentEmployee
          ? "Chỉnh Sửa Thông Tin Nhân Viên"
          : "Thêm Nhân Viên Mới"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Họ và Tên:</label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          {errors.fullName && (
            <p className="error-message">{errors.fullName}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && <p className="error-message">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="position">Vị trí:</label>
          <input
            type="text"
            id="position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          />
          {errors.position && (
            <p className="error-message">{errors.position}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="department">Phòng ban:</label>
          <input
            type="text"
            id="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />
          {errors.department && (
            <p className="error-message">{errors.department}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="startDate">Ngày vào làm:</label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          {errors.startDate && (
            <p className="error-message">{errors.startDate}</p>
          )}
        </div>

        <button type="submit">
          {currentEmployee ? "Cập Nhật" : "Thêm Nhân Viên"}
        </button>
        {currentEmployee && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="cancel-button"
          >
            Hủy
          </button>
        )}
      </form>
    </div>
  );
};

export default EmployeeForm;
