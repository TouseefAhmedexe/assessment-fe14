import { useNavigate } from "react-router-dom";
import { useEmployee } from "../contexts/EmployeeContext";
import { useTheme } from "../contexts/ThemeContext";
import Navbar from "../components/Navbar";

function EmployeeList() {
  const { employees, deleteEmployee } = useEmployee();
  const { theme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className={`page ${theme}`}>
      <Navbar />
      <div className="content">
        <h2>Employees</h2>
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Role</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(function (emp) {
              return (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>{emp.role}</td>
                  <td>${emp.salary.toLocaleString()}</td>
                  <td>
                    <button onClick={function () { navigate("/employees/" + emp.id); }}>
                      View
                    </button>
                    <button onClick={function () { deleteEmployee(emp.id); }}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeList;
