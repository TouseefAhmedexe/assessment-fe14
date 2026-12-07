import { useAuth } from "../contexts/AuthContext";
import { useEmployee } from "../contexts/EmployeeContext";
import { useTheme } from "../contexts/ThemeContext";
import Navbar from "../components/Navbar";

function Dashboard() {
  const { user } = useAuth();
  const { employees } = useEmployee();
  const { theme } = useTheme();

  const departments = [...new Set(employees.map(function (emp) { return emp.department; }))];

  return (
    <div className={`page ${theme}`}>
      <Navbar />
      <div className="content">
        <h2>Welcome, {user.name}</h2>
        <p>Role: {user.role}</p>
        <div className="stats">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <p>{employees.length}</p>
          </div>
          <div className="stat-card">
            <h3>Departments</h3>
            <p>{departments.length}</p>
          </div>
        </div>
        <div className="department-list">
          <h3>Departments</h3>
          <ul>
            {departments.map(function (dept) {
              return <li key={dept}>{dept}</li>;
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
