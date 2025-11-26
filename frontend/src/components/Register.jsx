import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/Authservice';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else {
      let hasUpper = false, hasLower = false, hasDigit = false, hasSpecial = false;

      for (const c of formData.password) {
        if (c >= 'A' && c <= 'Z') hasUpper = true;
        else if (c >= 'a' && c <= 'z') hasLower = true;
        else if (c >= '0' && c <= '9') hasDigit = true;
        else hasSpecial = true;
      }

      if (!hasUpper || !hasLower || !hasDigit || !hasSpecial) {
        newErrors.password = 'Password must contain uppercase, lowercase, number, and special character';
      }
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const userData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role
      };

      await authService.register(userData);

      localStorage.setItem(
        'registeredUser',
        JSON.stringify({ name: userData.name, email: userData.email, role: userData.role })
      );

      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (error) {
      setSubmitError(error.response?.data || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-4xl h-full bg-white rounded-2xl flex overflow-hidden shadow-lg" role="dialog" aria-label="Register form">
        {/* Left image column */}
        <div className="hidden sm:flex sm:w-1/2 h-full items-center justify-center bg-white overflow-hidden">
          <img
            src="https://mir-s3-cdn-cf.behance.net/project_modules/hd/e065cf61856557.5a7c0ba3cf0bf.gif"
            alt="Auth illustration"
            className="w-11/12 max-h-[calc(100%-40px)] object-contain block"
          />
        </div>
        {/* Right: form/content */}
        <div className="w-full sm:w-1/2 p-8 flex flex-col justify-center overflow-hidden">
          <div className="text-center mb-2">
            <h2 className="text-3xl font-semibold text-[#177e76]">Sign Up</h2>
          </div>
          {submitError && (
            <div className="bg-red-50 text-red-600 p-2 rounded mb-2">
              {submitError}
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-2" autoComplete="off">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="h-10 px-2.5 py-2 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
              autoComplete="off"
            />
            {errors.name && <div className="text-red-600 text-xs">{errors.name}</div>}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={handleChange}
              className="h-10 px-2.5 py-2 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
              autoComplete="off"
            />
            {errors.email && <div className="text-red-600 text-xs">{errors.email}</div>}
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={handleChange}
              className="h-10 px-2.5 py-2 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
              autoComplete="new-password"
            />
            {errors.password && <div className="text-red-600 text-xs">{errors.password}</div>}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="h-10 px-2.5 py-2 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
              autoComplete="off"
            />
            {errors.confirmPassword && <div className="text-red-600 text-xs">{errors.confirmPassword}</div>}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-3 h-11 rounded-full border-0 bg-gradient-to-r from-[#599993] via-[#AECAC5] to-[#FDB9A5] text-white text-lg font-bold transition-all duration-200 disabled:opacity-70"
            >
              {isLoading ? 'Registering...' : 'Register'}
            </button>
            <div className="text-center mt-2 text-sm text-[#177e76]">
              Already have an account?{' '}
              <Link to="/login" className="font-bold hover:underline text-[#f4a85c]">
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
