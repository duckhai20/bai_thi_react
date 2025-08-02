import { useState, useMemo } from "react";
import "./App.css"; // File CSS tổng thể cho ứng dụng
import EmployeeList from "./EmployeeList"; // Component hiển thị danh sách
import EmployeeForm from "./EmployeeForm"; // Component form thêm/sửa nhân viên
import DeleteConfirmation from "./DeleteConfirmation"; // Component hộp thoại xác nhận xóa

// Dữ liệu nhân sự mẫu ban đầu
const initialEmployees = [
  {
    id: 1,
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    position: "Kỹ sư phần mềm",
    department: "Phát triển sản phẩm",
    startDate: "2023-01-15",
  },
  {
    id: 2,
    fullName: "Trần Thị B",
    email: "tranb@example.com",
    position: "Quản lý dự án",
    department: "Quản lý",
    startDate: "2022-03-01",
  },
  {
    id: 3,
    fullName: "Lê Văn C",
    email: "levanc@example.com",
    position: "Thiết kế đồ họa",
    department: "Marketing",
    startDate: "2023-07-20",
  },
  {
    id: 4,
    fullName: "Phạm Thị D",
    email: "phamd@example.com",
    position: "Nhân viên kinh doanh",
    department: "Kinh doanh",
    startDate: "2024-02-10",
  },
  {
    id: 5,
    fullName: "Nguyễn Văn E",
    email: "nguyenvane@example.com",
    position: "Kỹ sư kiểm thử",
    department: "Phát triển sản phẩm",
    startDate: "2023-05-01",
  },
];

function App() {
  // State quản lý danh sách nhân viên
  const [employees, setEmployees] = useState(initialEmployees);
  // State lưu trữ phòng ban đang được chọn để lọc
  const [selectedDepartment, setSelectedDepartment] = useState("");
  // State lưu trữ nhân viên đang được chỉnh sửa (null nếu không có)
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  // State lưu trữ nhân viên cần xác nhận xóa (null nếu không có hộp thoại mở)
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  // Hàm để thêm nhân viên mới vào danh sách
  const handleAddEmployee = (employeeData) => {
    // Tìm ID lớn nhất hiện có. Nếu danh sách rỗng, bắt đầu từ 0.
    const maxId =
      employees.length > 0 ? Math.max(...employees.map((emp) => emp.id)) : 0;
    // ID mới sẽ bằng maxId + 1
    const newId = maxId + 1;

    const newEmployee = {
      id: newId,
      ...employeeData, // Lấy các dữ liệu còn lại từ form
    };

    // Cập nhật state employees bằng cách thêm nhân viên mới
    setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
  };

  // Hàm để cập nhật thông tin nhân viên hiện có
  const handleUpdateEmployee = (updatedEmployee) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((emp) =>
        // Tìm nhân viên theo ID và thay thế bằng thông tin đã cập nhật
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
    // Sau khi cập nhật, thoát khỏi chế độ chỉnh sửa
    setEmployeeToEdit(null);
  };

  // Hàm được gọi khi nhấn nút "Sửa" trong EmployeeList
  const handleEdit = (employee) => {
    setEmployeeToEdit(employee); // Lưu nhân viên cần sửa vào state
    setEmployeeToDelete(null); // Đảm bảo không có hộp thoại xóa nào đang mở khi sửa
  };

  // Hàm được gọi khi nhấn nút "Xóa" trong EmployeeList
  const handleDelete = (employee) => {
    setEmployeeToDelete(employee); // Lưu nhân viên cần xóa để hiển thị hộp thoại xác nhận
    setEmployeeToEdit(null); // Đảm bảo không ở chế độ chỉnh sửa khi yêu cầu xóa
  };

  // Hàm xác nhận xóa (khi người dùng nhấn "Xác nhận" trong hộp thoại)
  const confirmDelete = () => {
    if (employeeToDelete) {
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp.id !== employeeToDelete.id)
      );
      setEmployeeToDelete(null); // Đóng hộp thoại xác nhận sau khi xóa
    }
  };

  // Hàm hủy xóa (khi người dùng nhấn "Hủy bỏ" trong hộp thoại)
  const cancelDelete = () => {
    setEmployeeToDelete(null); // Đóng hộp thoại xác nhận mà không xóa
  };

  // Hàm được gọi khi nhấn nút "Hủy" trong EmployeeForm
  const handleCancelEdit = () => {
    setEmployeeToEdit(null); // Thoát khỏi chế độ chỉnh sửa
  };

  // Lấy danh sách các phòng ban duy nhất từ dữ liệu nhân viên hiện tại
  // Dùng useMemo để tối ưu, chỉ tính toán lại khi danh sách employees thay đổi
  const uniqueDepartments = useMemo(() => {
    const departments = employees.map((emp) => emp.department);
    // Thêm 'Tất cả' vào đầu danh sách và loại bỏ các giá trị trùng lặp
    return ["Tất cả", ...new Set(departments)];
  }, [employees]);

  // Lọc danh sách nhân viên dựa trên phòng ban được chọn
  // Dùng useMemo để tối ưu, chỉ lọc lại khi employees hoặc selectedDepartment thay đổi
  const filteredEmployees = useMemo(() => {
    if (selectedDepartment === "" || selectedDepartment === "Tất cả") {
      return employees; // Hiển thị tất cả nếu không có lọc hoặc chọn "Tất cả"
    }
    return employees.filter(
      (employee) => employee.department === selectedDepartment
    );
  }, [employees, selectedDepartment]);

  // Hàm xử lý khi giá trị dropdown lọc phòng ban thay đổi
  const handleDepartmentChange = (event) => {
    setSelectedDepartment(event.target.value);
  };

  return (
    <div className="App">
      <h1>Hệ Thống Quản Lý Nhân Sự</h1>
      {/* Component EmployeeForm: cho phép thêm mới hoặc chỉnh sửa nhân viên */}
      <EmployeeForm
        onAddEmployee={handleAddEmployee} // Prop để thêm nhân viên mới
        currentEmployee={employeeToEdit} // Prop để truyền dữ liệu nhân viên cần sửa
        onUpdateEmployee={handleUpdateEmployee} // Prop để cập nhật nhân viên
        onCancelEdit={handleCancelEdit} // Prop để hủy chế độ chỉnh sửa
      />
      <hr style={{ margin: "30px 0", borderColor: "#eee" }} />{" "}
      {/* Đường phân cách */}
      {/* Bộ lọc theo phòng ban */}
      <div className="filter-controls">
        <label htmlFor="department-select">Lọc theo phòng ban:</label>
        <select
          id="department-select"
          value={selectedDepartment}
          onChange={handleDepartmentChange}
        >
          {uniqueDepartments.map((dept) => (
            <option key={dept} value={dept === "Tất cả" ? "" : dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>
      {/* Component EmployeeList: hiển thị danh sách nhân viên đã lọc */}
      <EmployeeList
        employees={filteredEmployees} // Truyền danh sách nhân viên đã lọc
        onEdit={handleEdit} // Truyền hàm xử lý khi nhấn nút sửa
        onDelete={handleDelete} // Truyền hàm xử lý khi nhấn nút xóa
      />
      {/* Hiển thị hộp thoại xác nhận xóa nếu employeeToDelete có giá trị */}
      {employeeToDelete && (
        <DeleteConfirmation
          message={`Bạn có chắc chắn muốn xóa nhân viên "${employeeToDelete.fullName}"?`}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}

export default App;
