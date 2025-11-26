import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  const successMessage = location.state?.message;

  // Redirect if already authenticated
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (isAuthenticated || token) {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const isAdmin = user?.role && String(user.role).toLowerCase() === 'admin';
      navigate(location.state?.from || (isAdmin ? '/admin' : '/books'));
    }
  }, [isAuthenticated, navigate, location]);

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        navigate(location.pathname, { replace: true });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, navigate, location.pathname]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const isAdmin = user?.role && String(user.role).toLowerCase() === 'admin';
      navigate(location.state?.from || (isAdmin ? '/admin' : '/books'));
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during login');
    }
  };

  return (
    <div
      className="flex items-center justify-center bg-gray-100 px-4"
      style={{
        height: 'calc(100vh - 72px)',//space below navbar
        paddingTop: 18,
        paddingBottom: 18,
        overflow: 'hidden' 
      }}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-2xl"
        role="dialog"
        aria-label="Login form"
        style={{
          height: '100%',
          overflow: 'hidden',
          display: 'flex',
          boxShadow:
            '0 8px 30px rgba(26, 61, 58, 0.12), 0 0 60px rgba(89,153,147,0.08)'
        }}
      >
        <div className="flex w-full h-full">
          <div className="hidden sm:flex sm:w-1/2 h-full items-center justify-center overflow-hidden rounded-l-2xl">
            <img
              src="https://mir-s3-cdn-cf.behance.net/project_modules/hd/e065cf61856557.5a7c0ba3cf0bf.gif"
              alt="Auth illustration"
              className="max-w-full max-h-full object-contain"
              style={{ display: 'block' }}
            />
          </div>

          <div
            className="w-full sm:w-1/2 p-6 flex flex-col justify-center"
            style={{ overflow: 'hidden' }} // no internal scroll
          >
            <div className="flex justify-center mt-2 mb-6">
              <h2 className="text-3xl font-semibold text-center" style={{ color: '#2b7e76ff' }}>
                Login
              </h2>
            </div>

            {successMessage && (
              <div className="bg-green-50 text-green-600 p-3 rounded-md mb-3">
                {successMessage}
              </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md mb-3">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 px-2.5 py-2 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
              />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 px-2.5 py-2 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
              />

              <button
                type="submit"
                className="w-full p-2 text-white rounded-full text-lg font-medium mt-4"
                style={{ background: 'linear-gradient(90deg,#599993,#AECAC5,#FDB9A5)' }}
              >
                Login
              </button>

              <p className="text-center mt-2" style={{ color: '#599993' }}>
                Don't have an account?{' '}
                <Link to="/register" className="hover:underline font-bold" style={{ color: '#F8BE64' }}>
                  Signup now
                </Link>
              </p>
            </form>
            <div style={{ height: 6 }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;