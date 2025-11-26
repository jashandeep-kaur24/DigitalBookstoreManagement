import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const UserRoute = ({ children }) => {
  const { isAuthenticated, isAdmin } = useAuth();

  // Only allow access if authenticated and NOT admin
  if (!isAuthenticated || isAdmin) {
    return <Navigate to={isAdmin ? "/admin" : "/login"} />;
  }

  return children;
};

export default UserRoute;