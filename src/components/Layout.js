import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Users, BookOpen, Home, User } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout, hasRole } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-primary-600" />
                <span className="text-xl font-bold text-gray-900">Student Hub</span>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex ml-10 space-x-4">
                <a href="#" className="nav-link active">
                  <Home className="inline-block h-4 w-4 mr-1" />
                  Dashboard
                </a>
                {hasRole('parent') && (
                  <a href="#" className="nav-link">
                    <User className="inline-block h-4 w-4 mr-1" />
                    My Children
                  </a>
                )}
                {hasRole('school') && (
                  <a href="#" className="nav-link">
                    <Users className="inline-block h-4 w-4 mr-1" />
                    Students
                  </a>
                )}
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                </div>
                <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-600">
                    {user?.name?.charAt(0)}
                  </span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn-secondary flex items-center space-x-1"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="nav-link active block">
              <Home className="inline-block h-4 w-4 mr-1" />
              Dashboard
            </a>
            {hasRole('parent') && (
              <a href="#" className="nav-link block">
                <User className="inline-block h-4 w-4 mr-1" />
                My Children
              </a>
            )}
            {hasRole('school') && (
              <a href="#" className="nav-link block">
                <Users className="inline-block h-4 w-4 mr-1" />
                Students
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
