import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../contexts/EmployeeContext";
import { useTheme } from "../contexts/ThemeContext";
import Navbar from "../components/Navbar";

function AddEmployee() {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");

  const { addEmployee } = useEmployee();
  const { theme } = useTheme();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    addEmployee({
      name: name,
      department: department,
      role: role,
      salary: Number(salary),
    });
    navigate("/employees");
  }

  return (
    <div className={`page ${theme}`}>
      <Navbar />
      <div className="content">
        <h2>Add Employee</h2>
        <form onSubmit={handleSubmit} className="employee-form">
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
          <button type="submit">Add Employee</button>
          <button type="button" onClick={function () { navigate("/employees"); }}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;
