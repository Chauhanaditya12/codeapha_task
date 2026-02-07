import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api'; // Import the centralized API instance

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user'); // Use 'user' key
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password }); // Use api instance
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data)); // Use 'user' key
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password, role = 'user') => { // Default role to 'user'
    try {
      const response = await api.post('/auth/register', { name, email, password, role }); // Use api instance
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data)); // Use 'user' key
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user'); // Use 'user' key
  };

  const isAdmin = user && user.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};