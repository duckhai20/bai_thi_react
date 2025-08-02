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
  {
    id: 6,
    fullName: "Hoàng Văn F",
    email: "hoangf@example.com",
    position: "Kiểm toán viên",
    department: "Tài chính", // Thêm phòng ban mới
    startDate: "2022-11-20",
  },
];

// Danh sách phòng ban tĩnh (cố định)
const staticDepartments = [
  "Tất cả",
  "Phát triển sản phẩm",
  "Quản lý",
  "Marketing",
  "Kinh doanh",
  "Tài chính",
  "Hành chính nhân sự", // Thêm các phòng ban khác nếu cần
];

function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  // State cho chuỗi tìm kiếm
  const [searchTerm, setSearchTerm] = useState("");
  // State cho thứ tự sắp xếp: 'asc' (tăng dần), 'desc' (giảm dần), '' (không sắp xếp)
  const [sortOrder, setSortOrder] = useState(""); // Mặc định không sắp xếp

  // Hàm để thêm nhân viên mới
  const handleAddEmployee = (employeeData) => {
    const maxId =
      employees.length > 0 ? Math.max(...employees.map((emp) => emp.id)) : 0;
    const newId = maxId + 1;
    const newEmployee = { id: newId, ...employeeData };
    setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
  };

  // Hàm để cập nhật thông tin nhân viên hiện có
  const handleUpdateEmployee = (updatedEmployee) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((emp) =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
    setEmployeeToEdit(null);
  };

  // Hàm được gọi khi nhấn nút "Sửa"
  const handleEdit = (employee) => {
    setEmployeeToEdit(employee);
    setEmployeeToDelete(null); // Đảm bảo không có hộp thoại xóa nào đang mở
  };

  // Hàm được gọi khi nhấn nút "Xóa"
  const handleDelete = (employee) => {
    setEmployeeToDelete(employee);
    setEmployeeToEdit(null); // Đảm bảo không ở chế độ chỉnh sửa khi xóa
  };

  // Hàm xác nhận xóa
  const confirmDelete = () => {
    if (employeeToDelete) {
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp.id !== employeeToDelete.id)
      );
      setEmployeeToDelete(null);
    }
  };

  // Hàm hủy xóa
  const cancelDelete = () => {
    setEmployeeToDelete(null);
  };

  // Hàm hủy chỉnh sửa
  const handleCancelEdit = () => {
    setEmployeeToEdit(null);
  };

  // --- Logic Tìm kiếm và Sắp xếp ---

  // Lọc và sắp xếp danh sách nhân viên
  const processedEmployees = useMemo(() => {
    let currentEmployees = [...employees]; // Tạo bản sao để tránh thay đổi trực tiếp state

    // 1. Lọc theo phòng ban
    if (selectedDepartment !== "" && selectedDepartment !== "Tất cả") {
      currentEmployees = currentEmployees.filter(
        (employee) => employee.department === selectedDepartment
      );
    }

    // 2. Tìm kiếm theo tên hoặc email
    if (searchTerm.trim() !== "") {
      const lowerCaseSearchTerm = searchTerm.trim().toLowerCase();
      currentEmployees = currentEmployees.filter(
        (employee) =>
          employee.fullName.toLowerCase().includes(lowerCaseSearchTerm) ||
          employee.email.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    // 3. Sắp xếp theo ngày vào làm
    if (sortOrder !== "") {
      currentEmployees.sort((a, b) => {
        const dateA = new Date(a.startDate);
        const dateB = new Date(b.startDate);

        if (sortOrder === "asc") {
          return dateA.getTime() - dateB.getTime(); // Tăng dần
        } else {
          // sortOrder === 'desc'
          return dateB.getTime() - dateA.getTime(); // Giảm dần
        }
      });
    }

    return currentEmployees;
  }, [employees, selectedDepartment, searchTerm, sortOrder]); // Dependencies

  // Hàm xử lý thay đổi ô tìm kiếm
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Hàm xử lý thay đổi thứ tự sắp xếp
  const handleSortChange = (order) => {
    setSortOrder(order);
  };

  // Hàm xử lý thay đổi dropdown phòng ban tĩnh
  const handleDepartmentChange = (event) => {
    setSelectedDepartment(event.target.value);
  };

  return (
    <div className="App">
      <h1>Hệ Thống Quản Lý Nhân Sự</h1>

      <EmployeeForm
        onAddEmployee={handleAddEmployee}
        currentEmployee={employeeToEdit}
        onUpdateEmployee={handleUpdateEmployee}
        onCancelEdit={handleCancelEdit}
      />

      <hr className="divider" />

      {/* Control Panel cho tìm kiếm, lọc, sắp xếp */}
      <div className="control-panel">
        {/* Tìm kiếm */}
        <div className="search-filter-group">
          <label htmlFor="search-input">Tìm kiếm:</label>
          <input
            type="text"
            id="search-input"
            placeholder="Theo tên hoặc Email..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {/* Lọc theo phòng ban tĩnh */}
        <div className="search-filter-group">
          <label htmlFor="department-select">Phòng ban:</label>
          <select
            id="department-select"
            value={selectedDepartment}
            onChange={handleDepartmentChange}
          >
            {staticDepartments.map((dept) => (
              <option key={dept} value={dept === "Tất cả" ? "" : dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Sắp xếp */}
        <div className="sort-group">
          <label>Sắp xếp theo Ngày vào làm:</label>
          <button
            className={`sort-button ${sortOrder === "asc" ? "active" : ""}`}
            onClick={() => handleSortChange("asc")}
          >
            Tăng dần
          </button>
          <button
            className={`sort-button ${sortOrder === "desc" ? "active" : ""}`}
            onClick={() => handleSortChange("desc")}
          >
            Giảm dần
          </button>
          {sortOrder !== "" && ( // Nút "Clear" chỉ hiện khi đang sắp xếp
            <button
              className="sort-button clear-sort"
              onClick={() => handleSortChange("")}
            >
              Xóa sắp xếp
            </button>
          )}
        </div>
      </div>

      <EmployeeList
        employees={processedEmployees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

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
