import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, GraduationCap, AlertCircle, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated, error, clearError } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Clear auth errors when component unmounts or inputs change
  useEffect(() => {
    if (error) {
      clearError();
    }
  }, [email, password, error, clearError]);

  // Form validation
  const validateForm = useCallback(() => {
    const newErrors = { email: '', password: '' };
    
    // Email validation
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }
    
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  }, [email, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);

    try {
      const result = await login({ email, password });
      if (result.success) {
        // Redirect to dashboard on successful login
        navigate('/dashboard');
      }
      // Error handling is now managed by AuthContext
    } catch (err) {
      console.error('Login submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    if (field === 'email') {
      setEmail(value);
    } else {
      setPassword(value);
    }
    // Clear field-specific error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center px-4">
      {/* Skip to main content for screen readers */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 btn-primary">
        Skip to main content
      </a>
      
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <header className="text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <GraduationCap className="h-12 w-12 text-primary-600" aria-hidden="true" />
            <h1 className="text-3xl font-bold text-gray-900">Student Hub</h1>
          </div>
          <p className="text-gray-600">
            Track and understand your child's academic performance
          </p>
          <p className="text-xs text-gray-500 mt-2">Demo: parent@example.com / password123</p>
        </header>

        {/* Login Form */}
        <main id="main-content">
          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={!!errors.email}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    value={email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="parent@example.com"
                  />
                  {errors.email && (
                    <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-red-500" aria-hidden="true" />
                  )}
                </div>
                {errors.email && (
                  <p id="email-error" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    aria-required="true"
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    aria-invalid={!!errors.password}
                    className={`form-input pr-10 ${errors.password ? 'error' : ''}`}
                    value={password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="password123"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-primary-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                  {errors.password && (
                    <AlertCircle className="absolute right-10 top-1/2 transform -translate-y-1/2 h-5 w-5 text-red-500" aria-hidden="true" />
                  )}
                </div>
                {errors.password && (
                  <p id="password-error" className="form-error" role="alert">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Global error display */}
              {error && (
                <div className="alert alert-error" role="alert">
                  <AlertCircle className="h-5 w-5 inline-block mr-2" aria-hidden="true" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
                aria-describedby={loading ? 'loading-status' : undefined}
              >
                {loading ? (
                  <>
                    <div className="loading-spinner mr-2" aria-hidden="true"></div>
                    <span id="loading-status" className="sr-only">
                      Signing in, please wait
                    </span>
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
          </div>
        </main>

        {/* Quick Login Buttons */}
        <section className="card" aria-labelledby="quick-login-heading">
          <h2 id="quick-login-heading" className="text-lg font-semibold text-gray-900 mb-4">
            Quick Login
          </h2>
          <div className="space-y-2">
            <button
              onClick={() => {
                setEmail('parent@example.com');
                setPassword('password123');
                setErrors({ email: '', password: '' });
              }}
              className="btn btn-secondary w-full text-left"
              aria-label="Login as Parent with demo credentials"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Login as Parent (parent@example.com)
            </button>
            <button
              onClick={() => {
                setEmail('school@example.com');
                setPassword('password123');
                setErrors({ email: '', password: '' });
              }}
              className="btn btn-secondary w-full text-left"
              aria-label="Login as School with demo credentials"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Login as School (school@example.com)
            </button>
          </div>
        </section>

        {/* Demo Accounts */}
        <footer className="card" aria-labelledby="demo-accounts-heading">
          <h2 id="demo-accounts-heading" className="text-lg font-semibold text-gray-900 mb-4">
            Demo Accounts
          </h2>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Users className="h-5 w-5 text-primary-600 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-gray-900">Parent Account</p>
                <p className="text-sm text-gray-600">Email: parent@example.com</p>
                <p className="text-sm text-gray-600">Password: password123</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <BookOpen className="h-5 w-5 text-secondary-600 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-gray-900">School Account</p>
                <p className="text-sm text-gray-600">Email: school@example.com</p>
                <p className="text-sm text-gray-600">Password: password123</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Login;
