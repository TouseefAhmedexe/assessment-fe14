import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import { EmployeeProvider } from "./EmployeeContext";

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <EmployeeProvider>
          {children}
        </EmployeeProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
