import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import AdminDashboard from './admin/AdminDashboard';

const Dashboard = () => {
  const { user } = useAuth();

  // Redirect to login if no user
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role-based dashboard rendering
  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'warden':
      return <Navigate to="/warden/rooms" replace />;
    case 'student':
      return <Navigate to="/profile" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default Dashboard;
