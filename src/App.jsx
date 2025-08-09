import { useState, useEffect, useMemo } from "react";
import "./App.css";
import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import DeleteConfirmation from "./DeleteConfirmation";

const API_BASE_URL = "http://localhost:3001";
// const API_BASE_URL = "https://6884c146745306380a3945ed.mockapi.io/api/v1";
const staticDepartments = [
  "Tất cả",
  "Phát triển sản phẩm",
  "Quản lý",
  "Marketing",
  "Kinh doanh",
  "Tài chính",
  "Hành chính nhân sự",
];

function App() {
  const [employees, setEmployees] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE_URL}/employees`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setEmployees(data);
      } catch (e) {
        console.error("Failed to fetch employees:", e);
        setError("Không thể tải dữ liệu nhân viên. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  const handleAddEmployee = async (employeeData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const newEmployee = await response.json();
      setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
    } catch (e) {
      console.error("Failed to add employee:", e);
      alert("Không thể thêm nhân viên. Vui lòng kiểm tra lại thông tin.");
    }
  };

  const handleUpdateEmployee = async (updatedEmployee) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/employees/${updatedEmployee.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedEmployee),
        }
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setEmployees((prevEmployees) =>
        prevEmployees.map((emp) => (emp.id === data.id ? data : emp))
      );
      setEmployeeToEdit(null);
    } catch (e) {
      console.error("Failed to update employee:", e);
      alert("Không thể cập nhật nhân viên. Vui lòng thử lại.");
    }
  };

  const handleEdit = (employee) => {
    setEmployeeToEdit(employee);
    setEmployeeToDelete(null);
  };

  const handleDelete = (employee) => {
    setEmployeeToDelete(employee);
    setEmployeeToEdit(null);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/employees/${employeeToDelete.id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp.id !== employeeToDelete.id)
      );
      setEmployeeToDelete(null);
    } catch (e) {
      console.error("Failed to delete employee:", e);
      alert("Không thể xóa nhân viên. Vui lòng thử lại.");
    }
  };

  const cancelDelete = () => {
    setEmployeeToDelete(null);
  };

  const handleCancelEdit = () => {
    setEmployeeToEdit(null);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
  };

  const handleDepartmentChange = (event) => {
    setSelectedDepartment(event.target.value);
  };

  const processedEmployees = useMemo(() => {
    let currentEmployees = [...employees];

    if (selectedDepartment !== "" && selectedDepartment !== "Tất cả") {
      currentEmployees = currentEmployees.filter(
        (employee) => employee.department === selectedDepartment
      );
    }

    if (searchTerm.trim() !== "") {
      const lowerCaseSearchTerm = searchTerm.trim().toLowerCase();
      currentEmployees = currentEmployees.filter(
        (employee) =>
          employee.fullName.toLowerCase().includes(lowerCaseSearchTerm) ||
          employee.email.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    if (sortOrder !== "") {
      currentEmployees.sort((a, b) => {
        const dateA = new Date(a.startDate);
        const dateB = new Date(b.startDate);

        if (sortOrder === "asc") {
          return dateA.getTime() - dateB.getTime();
        } else {
          return dateB.getTime() - dateA.getTime();
        }
      });
    }

    return currentEmployees;
  }, [employees, selectedDepartment, searchTerm, sortOrder]);

  if (loading) {
    return (
      <div className="App">
        <h1>Đang tải dữ liệu nhân viên...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App error-message-container">
        <h2>Lỗi: {error}</h2>
        <p>
          Vui lòng kiểm tra kết nối tới Mock API (chắc chắn `json-server` đang
          chạy trên cổng 3001).
        </p>
      </div>
    );
  }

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

      <div className="control-panel">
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
          {sortOrder !== "" && (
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
