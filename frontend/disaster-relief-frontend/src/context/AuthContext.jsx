import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null); // { name, role: 'victim' | 'volunteer' }

  const login = ({ name, role }) => {
    const u = { name, role };
    setUser(u);
    // redirect according to role
    if (role === "victim") navigate("/victim");
    else navigate("/volunteer");
  };

  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  const value = { user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
