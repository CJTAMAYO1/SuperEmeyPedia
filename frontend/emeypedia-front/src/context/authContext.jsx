import { createContext, useState, useEffect } from "react";

// Crear contexto
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null); // puedes guardar más info del usuario
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Revisar si ya hay sesión guardada en localStorage
    const savedToken = localStorage.getItem("authToken");
    const savedUser = localStorage.getItem("username");
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
      setUser(savedUser || null);
    }
  }, []);

  // Función de login
  const login = (token, username) => {
    localStorage.setItem("authToken", token);
    localStorage.setItem("username", username);
    setToken(token);
    setUser(username);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("username");
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
