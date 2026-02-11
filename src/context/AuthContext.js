import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockUsers } from '../data/mockData';

// User types and interfaces
const USER_ROLES = {
  PARENT: 'parent',
  SCHOOL: 'school'
};

/* User types and interfaces (JSDoc for better IDE support) */
/** @typedef {Object} User
 * @property {number} id - User ID
 * @property {string} email - User email
 * @property {string} role - User role (parent|school)
 * @property {string} name - User name
 * @property {string} [schoolId] - School ID (for school users)
 * @property {number[]} [childrenIds] - Children IDs (for parent users)
 */

/** @typedef {Object} AuthState
 * @property {User|null} user - Current user
 * @property {boolean} loading - Loading state
 * @property {string|null} error - Error message
 */

/** @typedef {Object} LoginCredentials
 * @property {string} email - User email
 * @property {string} password - User password
 */

/** @typedef {Object} LoginResult
 * @property {boolean} success - Login success status
 * @property {User} [user] - User object (if successful)
 * @property {string} [error] - Error message (if failed)
 */

/** @typedef {Object} AuthContextType
 * @property {User|null} user - Current user
 * @property {boolean} loading - Loading state
 * @property {string|null} error - Error message
 * @property {function(LoginCredentials): Promise<LoginResult>} login - Login function
 * @property {function(): void} logout - Logout function
 * @property {function(string): boolean} hasRole - Role check function
 * @property {function(): boolean} isAuthenticated - Auth check function
 * @property {function(): void} clearError - Clear error function
 */

// Create authentication context
const AuthContext = React.createContext(undefined);

// Custom hook to use auth context with error boundary
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Authentication provider component with enhanced security
export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = React.useState({
    user: null,
    loading: true,
    error: null
  });

  // Security: Clear sensitive data from localStorage on mount
  const clearSensitiveData = React.useCallback(() => {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.includes('password') || key.includes('token') || key === 'user')) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
  }, []);

  // Check for existing session on mount with validation
  React.useEffect(() => {
    const initializeAuth = () => {
      try {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          // Validate user object structure
          if (parsedUser && parsedUser.id && parsedUser.email && parsedUser.role) {
            setAuthState({
              user: parsedUser,
              loading: false,
              error: null
            });
          } else {
            clearSensitiveData();
            setAuthState({
              user: null,
              loading: false,
              error: null
            });
          }
        } else {
          setAuthState({
            user: null,
            loading: false,
            error: null
          });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        clearSensitiveData();
        setAuthState({
          user: null,
          loading: false,
          error: null
        });
      }
    };

    initializeAuth();
  }, [clearSensitiveData]);

  // Enhanced login function with better security and validation
  const login = React.useCallback(async (credentials) => {
    const { email, password } = credentials;
    
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }));
      
      // Input validation
      if (!email || !password) {
        const error = 'Please enter both email and password';
        setAuthState(prev => ({ ...prev, loading: false, error }));
        return { success: false, error };
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        const error = 'Please enter a valid email address';
        setAuthState(prev => ({ ...prev, loading: false, error }));
        return { success: false, error };
      }

      // Password strength validation
      if (password.length < 6) {
        const error = 'Password must be at least 6 characters long';
        setAuthState(prev => ({ ...prev, loading: false, error }));
        return { success: false, error };
      }
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find user in mock data with case-insensitive email
      const foundUser = mockUsers.find(
        user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
      );

      console.log('Login attempt:', { email, foundUser: !!foundUser }); // Debug log

      if (foundUser) {
        const userToSave = {
          id: foundUser.id,
          email: foundUser.email,
          role: foundUser.role,
          name: foundUser.name,
          ...(foundUser.schoolId && { schoolId: foundUser.schoolId }),
          ...(foundUser.childrenIds && { childrenIds: foundUser.childrenIds })
        };
        
        // Store user data (excluding password)
        localStorage.setItem('user', JSON.stringify(userToSave));
        
        setAuthState({
          user: userToSave,
          loading: false,
          error: null
        });
        
        console.log('Login successful:', userToSave);
        return { success: true, user: userToSave };
      } else {
        const error = 'Invalid email or password';
        setAuthState(prev => ({ ...prev, loading: false, error }));
        console.log('Login failed: Invalid credentials');
        return { success: false, error };
      }
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = 'Login failed. Please try again.';
      setAuthState(prev => ({ ...prev, loading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  }, []);

  // Enhanced logout function with complete cleanup
  const logout = React.useCallback(() => {
    try {
      clearSensitiveData();
      setAuthState({
        user: null,
        loading: false,
        error: null
      });
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [clearSensitiveData]);

  // Check if user has specific role
  const hasRole = React.useCallback((role) => {
    return authState.user?.role === role;
  }, [authState.user]);

  // Check if user is authenticated
  const isAuthenticated = React.useCallback(() => {
    return !!authState.user;
  }, [authState.user]);

  // Clear error state
  const clearError = React.useCallback(() => {
    setAuthState(prev => ({ ...prev, error: null }));
  }, []);

  const value = {
    user: authState.user,
    loading: authState.loading,
    error: authState.error,
    login,
    logout,
    hasRole,
    isAuthenticated,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
