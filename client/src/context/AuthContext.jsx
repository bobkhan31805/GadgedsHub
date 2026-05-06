import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem('adminInfo');
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    if (data.role === 'admin') {
      setAdmin(data);
      localStorage.setItem('adminInfo', JSON.stringify(data));
      localStorage.setItem('adminToken', data.token);
    } else {
      throw new Error('Not authorized as admin');
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem('adminInfo');
    localStorage.removeItem('adminToken');
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
