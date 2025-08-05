import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import LoadingSpinner from './components/LoadingSpinner';
import ProtectedRoute from './components/ProtectedRoute';

// Mobile Optimization Styles
import './styles/mobile-optimizations.css';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Landing Page
import LandingPage from './pages/LandingPage';

// Auth Pages
import Login from './pages/auth/Login';
import LoginTest from './pages/LoginTest';
import Register from './pages/auth/Register';

// Dashboard
import Dashboard from './pages/Dashboard';

// Admin Pages
import ManageRooms from './pages/admin/ManageRooms';
import ManageBooks from './pages/admin/ManageBooks';
import ManagePlacements from './pages/admin/ManagePlacements';
import ManageFeedback from './pages/admin/ManageFeedback';

// Student Pages
import Profile from './pages/student/Profile';
import MyPlacement from './pages/student/MyPlacement';
import Feedback from './pages/student/Feedback';
import StudentLibrary from './pages/student/Library';
import MyRoom from './pages/student/MyRoom';
import MyBooks from './pages/student/MyBooks';

// Warden Pages
import WardenRooms from './pages/warden/WardenRooms';
import WardenFeedback from './pages/warden/WardenFeedback';
import WardenLibrary from './pages/warden/WardenLibrary';
import WardenPlacements from './pages/warden/WardenPlacements';

const App = React.memo(() => {
  const { isAuthenticated, loading } = useAuth();
  
  // Prevent rapid re-renders during loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Application...</p>
        </div>
      </div>
    );
  }
  
  return (
    <Routes>
      {/* Landing Page - Show only if not authenticated */}
      <Route path="/" element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />
      } />
      
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
        } />
        <Route path="/register" element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />
        } />
        <Route path="/test" element={<LoginTest />} />
      </Route>
      
      {/* Protected Routes */}
      <Route element={<MainLayout />}>
        {/* Dashboard - accessible by all authenticated users */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        {/* Admin Routes */}
        <Route path="/admin/rooms" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageRooms />
          </ProtectedRoute>
        } />
        <Route path="/admin/books" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageBooks />
          </ProtectedRoute>
        } />

        <Route path="/admin/placements" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManagePlacements />
          </ProtectedRoute>
        } />
        <Route path="/admin/feedback" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageFeedback />
          </ProtectedRoute>
        } />
        
        {/* Student Routes */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/my-room" element={
          <ProtectedRoute allowedRoles={['student']}>
            <MyRoom />
          </ProtectedRoute>
        } />
        <Route path="/my-books" element={
          <ProtectedRoute allowedRoles={['student']}>
            <MyBooks />
          </ProtectedRoute>
        } />

        <Route path="/student/placements" element={
          <ProtectedRoute allowedRoles={['student']}>
            <MyPlacement />
          </ProtectedRoute>
        } />
        <Route path="/feedback" element={
          <ProtectedRoute allowedRoles={['student']}>
            <Feedback />
          </ProtectedRoute>
        } />
        <Route path="/student/library" element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentLibrary />
          </ProtectedRoute>
        } />
        
        {/* Warden Routes */}

        <Route path="/warden/rooms" element={
          <ProtectedRoute allowedRoles={['warden']}>
            <WardenRooms />
          </ProtectedRoute>
        } />
        <Route path="/warden/feedback" element={
          <ProtectedRoute allowedRoles={['warden']}>
            <WardenFeedback />
          </ProtectedRoute>
        } />
        <Route path="/warden/library" element={
          <ProtectedRoute allowedRoles={['warden']}>
            <WardenLibrary />
          </ProtectedRoute>
        } />
        <Route path="/warden/placements" element={
          <ProtectedRoute allowedRoles={['warden']}>
            <WardenPlacements />
          </ProtectedRoute>
        } />
      </Route>
      
      {/* Catch all - redirect to appropriate page */}
      <Route path="*" element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/" replace />
      } />
    </Routes>
  );
});

export default App;