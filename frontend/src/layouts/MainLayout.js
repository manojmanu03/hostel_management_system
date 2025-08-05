import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Define navigation items based on user role
  const getNavItems = () => {
    const commonItems = [
      { path: '/dashboard', name: 'Dashboard', icon: 'home' },
      { path: '/profile', name: 'Profile', icon: 'user' },
    ];

    const adminItems = [
      { path: '/admin/rooms', name: 'Manage Rooms', icon: 'building' },
      { path: '/admin/books', name: 'Library', icon: 'book' },

      { path: '/admin/placements', name: 'Placements', icon: 'briefcase' },
      { path: '/admin/feedback', name: 'Feedback', icon: 'comment' },
    ];

    const wardenItems = [
      { path: '/warden/rooms', name: 'Room Details', icon: 'building' },
      { path: '/warden/library', name: 'Library Details', icon: 'book' },
      { path: '/warden/placements', name: 'Placement Details', icon: 'briefcase' },
      { path: '/warden/feedback', name: 'View Feedback', icon: 'comment' },
    ];

    const studentItems = [
      { path: '/my-room', name: 'My Room', icon: 'home' },
      { path: '/student/library', name: 'Library', icon: 'book-open' },
      { path: '/student/placements', name: 'Placements', icon: 'briefcase' },
      { path: '/feedback', name: 'Feedback', icon: 'comment' },
    ];

    switch (user?.role) {
      case 'admin':
        return [...commonItems, ...adminItems];
      case 'warden':
        return [...commonItems, ...wardenItems];
      case 'student':
        return [...commonItems, ...studentItems];
      default:
        return commonItems;
    }
  };

  const navItems = getNavItems();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-gray-800 text-white transition-all duration-300 ease-in-out`}
      >
        <div className="p-4 flex items-center justify-between">
          {isSidebarOpen ? (
            <h1 className="text-xl font-bold">Hostel MS</h1>
          ) : (
            <h1 className="text-xl font-bold">HMS</h1>
          )}
          <button 
            onClick={toggleSidebar}
            className="text-white focus:outline-none"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {isSidebarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              )}
            </svg>
          </button>
        </div>

        <nav className="mt-8">
          <ul>
            {navItems.map((item) => (
              <li key={item.path} className="mb-2">
                <Link
                  to={item.path}
                  className={`flex items-center py-3 px-4 ${location.pathname === item.path ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
                >
                  <i className={`fas fa-${item.icon} ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`}></i>
                  {isSidebarOpen && <span>{item.name}</span>}
                </Link>
              </li>
            ))}
            <li className="mt-8">
              <button
                onClick={handleLogout}
                className={`flex items-center py-3 px-4 w-full text-left hover:bg-gray-700`}
              >
                <i className={`fas fa-sign-out-alt ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`}></i>
                {isSidebarOpen && <span>Logout</span>}
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="px-4 py-3 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {navItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
              </h2>
            </div>
            <div className="flex items-center">
              <span className="mr-2 text-sm text-gray-600">
                {user?.name || 'User'} ({user?.role || 'user'})
              </span>
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;