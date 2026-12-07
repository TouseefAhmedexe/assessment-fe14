import { createContext, useContext, useReducer } from "react";

const EmployeeContext = createContext(null);

const initialEmployees = [
  { id: 1, name: "Alice Johnson", department: "Engineering", role: "Developer", salary: 75000 },
  { id: 2, name: "Bob Smith", department: "Design", role: "UI Designer", salary: 65000 },
  { id: 3, name: "Carol White", department: "Marketing", role: "Marketing Lead", salary: 70000 },
];

function employeeReducer(state, action) {
  switch (action.type) {
    case "ADD_EMPLOYEE":
      return [...state, action.payload];
    case "UPDATE_EMPLOYEE":
      return state.map(function (emp) {
        if (emp.id === action.payload.id) {
          return action.payload;
        }
        return emp;
      });
    case "DELETE_EMPLOYEE":
      return state.filter(function (emp) {
        return emp.id !== action.payload;
      });
    default:
      return state;
  }
}

export function EmployeeProvider({ children }) {
  const [employees, dispatch] = useReducer(employeeReducer, initialEmployees);

  function addEmployee(employee) {
    const newEmployee = { ...employee, id: Date.now() };
    dispatch({ type: "ADD_EMPLOYEE", payload: newEmployee });
  }

  function updateEmployee(employee) {
    dispatch({ type: "UPDATE_EMPLOYEE", payload: employee });
  }

  function deleteEmployee(id) {
    dispatch({ type: "DELETE_EMPLOYEE", payload: id });
  }

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, updateEmployee, deleteEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployee() {
  const context = useContext(EmployeeContext);
  if (context === null) {
    throw new Error("useEmployee must be used inside EmployeeProvider");
  }
  return context;
}
