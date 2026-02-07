import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  return user && isAdmin ? children : <Navigate to="/login" />;
};

export default AdminRoute;
