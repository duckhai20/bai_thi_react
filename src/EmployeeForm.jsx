import React, { useState, useEffect } from "react"; // Import useEffect để quản lý side effects
import "./EmployeeForm.css"; // Import file CSS riêng cho EmployeeForm

// Component EmployeeForm nhận các props:
// - onAddEmployee: Hàm để thêm nhân viên mới (từ App.jsx)
// - currentEmployee: Đối tượng nhân viên đang được chỉnh sửa (null nếu là chế độ thêm mới)
// - onUpdateEmployee: Hàm để cập nhật nhân viên (từ App.jsx)
// - onCancelEdit: Hàm để hủy chế độ chỉnh sửa (từ App.jsx)
const EmployeeForm = ({
  onAddEmployee,
  currentEmployee,
  onUpdateEmployee,
  onCancelEdit,
}) => {
  // States để quản lý giá trị của từng trường input trong form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [startDate, setStartDate] = useState("");

  // State để lưu trữ các thông báo lỗi cho từng trường
  const [errors, setErrors] = useState({});

  // useEffect hook: Sẽ chạy mỗi khi currentEmployee thay đổi
  // Dùng để điền dữ liệu vào form khi chuyển sang chế độ sửa, hoặc reset form
  useEffect(() => {
    if (currentEmployee) {
      // Nếu có nhân viên đang được chỉnh sửa, điền dữ liệu vào form
      setFullName(currentEmployee.fullName);
      setEmail(currentEmployee.email);
      setPosition(currentEmployee.position);
      setDepartment(currentEmployee.department);
      setStartDate(currentEmployee.startDate);
      setErrors({}); // Xóa các lỗi cũ khi chuyển sang chế độ sửa
    } else {
      // Nếu không có nhân viên nào đang được chỉnh sửa (chế độ thêm mới hoặc sau khi cập nhật/hủy),
      // thì reset form về trạng thái trống
      setFullName("");
      setEmail("");
      setPosition("");
      setDepartment("");
      setStartDate("");
      setErrors({}); // Xóa lỗi
    }
  }, [currentEmployee]); // Dependency array: useEffect sẽ chạy lại khi currentEmployee thay đổi

  // Hàm kiểm tra định dạng email bằng Regular Expression
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Hàm kiểm tra ngày tháng có hợp lệ (định dạng YYYY-MM-DD và là ngày hợp lệ)
  const validateDate = (dateString) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateString)) return false; // Kiểm tra định dạng chuỗi

    const date = new Date(dateString);
    // Kiểm tra xem đối tượng Date có hợp lệ không (không phải "Invalid Date")
    // và các thành phần năm, tháng, ngày có khớp với chuỗi gốc không
    const [year, month, day] = dateString.split("-").map(Number);
    return (
      date.getFullYear() === year &&
      date.getMonth() + 1 === month && // getMonth() trả về giá trị từ 0-11
      date.getDate() === day
    );
  };

  // Hàm xử lý khi người dùng submit form
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn chặn hành vi mặc định của form (tải lại trang)

    let newErrors = {}; // Đối tượng để lưu trữ các lỗi phát hiện được

    // Kiểm tra các trường bắt buộc không được để trống
    if (!fullName.trim()) newErrors.fullName = "Họ và Tên không được để trống.";
    if (!email.trim()) newErrors.email = "Email không được để trống.";
    if (!position.trim()) newErrors.position = "Vị trí không được để trống.";
    if (!department.trim())
      newErrors.department = "Phòng ban không được để trống.";
    if (!startDate.trim())
      newErrors.startDate = "Ngày vào làm không được để trống.";

    // Kiểm tra định dạng email nếu trường email không trống
    if (email.trim() && !validateEmail(email)) {
      newErrors.email = "Email không đúng định dạng.";
    }

    // Kiểm tra ngày vào làm nếu trường ngày vào làm không trống
    if (startDate.trim() && !validateDate(startDate)) {
      newErrors.startDate = "Ngày vào làm không hợp lệ (ví dụ: YYYY-MM-DD).";
    }

    // Nếu có bất kỳ lỗi nào, cập nhật state 'errors' và dừng hàm
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Nếu không có lỗi, xóa tất cả thông báo lỗi cũ
    setErrors({});

    // Tạo đối tượng dữ liệu nhân viên từ các state của form
    const employeeData = {
      fullName,
      email,
      position,
      department,
      startDate,
    };

    // Kiểm tra xem đang ở chế độ thêm mới hay chỉnh sửa
    if (currentEmployee) {
      // Nếu là chế độ chỉnh sửa, gọi hàm onUpdateEmployee từ component cha
      // Truyền vào dữ liệu đã cập nhật kèm theo ID của nhân viên gốc
      onUpdateEmployee({ ...employeeData, id: currentEmployee.id });
    } else {
      // Nếu là chế độ thêm mới, gọi hàm onAddEmployee từ component cha
      // ID sẽ được App.jsx tạo
      onAddEmployee(employeeData);
    }

    // Reset form về trạng thái trống sau khi submit thành công (chỉ khi thêm mới)
    // Nếu là sửa, form sẽ tự động reset khi currentEmployee bị set về null bởi App.jsx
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
      {/* Tiêu đề form thay đổi tùy thuộc vào chế độ (thêm mới/chỉnh sửa) */}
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
            required // Trường bắt buộc
          />
          {/* Hiển thị thông báo lỗi nếu có */}
          {errors.fullName && (
            <p className="error-message">{errors.fullName}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email" // Sử dụng type="email" để trình duyệt hỗ trợ kiểm tra cơ bản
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

        {/* Nút submit: text thay đổi tùy theo chế độ */}
        <button type="submit">
          {currentEmployee ? "Cập Nhật" : "Thêm Nhân Viên"}
        </button>
        {/* Nút Hủy: chỉ hiển thị khi đang ở chế độ chỉnh sửa */}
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
