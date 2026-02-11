import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Loading from './components/Loading';
import Login from './components/Login';
import Layout from './components/Layout';
import ParentDashboard from './components/ParentDashboard';
import SchoolDashboard from './components/SchoolDashboard';
import './index.css';

// Protected route component with loading states
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Loading fullScreen text="Authenticating..." />;
  }

  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

// Dashboard router component with error handling
const DashboardRouter = () => {
  const { hasRole, loading } = useAuth();

  if (loading) {
    return <Loading fullScreen text="Loading dashboard..." />;
  }

  if (hasRole('parent')) {
    return <ParentDashboard />;
  } else if (hasRole('school')) {
    return <SchoolDashboard />;
  } else {
    return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <ErrorBoundary>
                        <DashboardRouter />
                      </ErrorBoundary>
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route 
                path="*" 
                element={
                  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                    <div className="text-center">
                      <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
                      <p className="text-gray-600 mb-4">The page you're looking for doesn't exist.</p>
                      <button
                        onClick={() => window.location.href = '/dashboard'}
                        className="btn btn-primary"
                      >
                        Go to Dashboard
                      </button>
                    </div>
                  </div>
                } 
              />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
