import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEmployee } from "../contexts/EmployeeContext";
import { useTheme } from "../contexts/ThemeContext";
import Navbar from "../components/Navbar";

function EmployeeDetail() {
  const { id } = useParams();
  const { employees, updateEmployee } = useEmployee();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const employee = employees.find(function (emp) {
    return emp.id === Number(id);
  });

  const [name, setName] = useState(employee ? employee.name : "");
  const [department, setDepartment] = useState(employee ? employee.department : "");
  const [role, setRole] = useState(employee ? employee.role : "");
  const [salary, setSalary] = useState(employee ? employee.salary : "");
  const [saved, setSaved] = useState(false);

  if (!employee) {
    return (
      <div className={`page ${theme}`}>
        <Navbar />
        <div className="content">
          <p>Employee not found.</p>
          <button onClick={function () { navigate("/employees"); }}>Back</button>
        </div>
      </div>
    );
  }

  function handleUpdate(e) {
    e.preventDefault();
    updateEmployee({
      id: employee.id,
      name: name,
      department: department,
      role: role,
      salary: Number(salary),
    });
    setSaved(true);
  }

  return (
    <div className={`page ${theme}`}>
      <Navbar />
      <div className="content">
        <h2>Employee Detail</h2>
        <form onSubmit={handleUpdate} className="employee-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={function (e) { setName(e.target.value); }}
              required
            />
          </div>
          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              value={department}
              onChange={function (e) { setDepartment(e.target.value); }}
              required
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <input
              type="text"
              value={role}
              onChange={function (e) { setRole(e.target.value); }}
              required
            />
          </div>
          <div className="form-group">
            <label>Salary</label>
            <input
              type="number"
              value={salary}
              onChange={function (e) { setSalary(e.target.value); }}
              required
            />
          </div>
          {saved && <p className="success">Employee updated.</p>}
          <button type="submit">Update</button>
          <button type="button" onClick={function () { navigate("/employees"); }}>
            Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default EmployeeDetail;
