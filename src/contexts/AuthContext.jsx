import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(username, password) {
    if (username === "admin" && password === "admin123") {
      setUser({ name: "Touseef Ahmed", username: "admin", role: "Admin" });
      return true;
    }
    if (username === "john" && password === "john123") {
      setUser({ name: "John Doe", username: "john", role: "Manager" });
      return true;
    }
    return false;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
