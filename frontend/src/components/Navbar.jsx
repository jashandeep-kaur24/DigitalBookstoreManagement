import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartContext } from '../context/CartProvider';
import ProfileDropdown from './ProfileDropdown';

const Navbar = () => {
  const { isAuthenticated, logout, user, isAdmin } = useAuth();
  const cartCtx = React.useContext(cartContext);
  const cartItems = cartCtx?.cartItems || [];
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdownButton = document.getElementById('navbar-dropdown-btn');
      const dropdownMenu = document.getElementById('navbar-dropdown-menu');
      if (
        isDropdownOpen &&
        dropdownButton &&
        dropdownMenu &&
        !dropdownButton.contains(event.target) &&
        !dropdownMenu.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  const handleLogout = () => {
    setIsDropdownOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-teal-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-white text-xl font-bold no-underline">
              BookStore
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/books" className="text-white hover:text-teal-100 no-underline">
              Books
            </Link>
            
            {isAuthenticated && (
              <div className="flex items-center gap-6">
                <Link to="/cart" className="relative text-white hover:text-teal-100 no-underline">
                  <span className="flex items-center gap-1">
                    <i className="bi bi-cart3"></i>
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItems?.length || 0}
                    </span>
                  </span>
                </Link>

                <div className="relative">
                  <button
                    id="navbar-dropdown-btn"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <span className="text-teal-600 font-medium">
                        {user?.name?.[0]?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="text-white hover:text-teal-100 hidden sm:block">
                      {user?.name}
                    </span>
                    <i className={`bi bi-chevron-${isDropdownOpen ? 'up' : 'down'} text-white`}></i>
                  </button>

                  <ProfileDropdown
                    isOpen={isDropdownOpen}
                    setIsOpen={setIsDropdownOpen}
                    user={user}
                    isAdmin={isAdmin}
                    handleLogout={handleLogout}
                  />
                </div>
              </div>
            )}

            {!isAuthenticated && (
              <div className="flex items-center gap-4">
                <Link 
                  to="/register"
                  className="text-white hover:text-teal-100 no-underline"
                >
                  Register
                </Link>
                <Link 
                  to="/login"
                  className="bg-white text-teal-600 px-4 py-2 rounded-md hover:bg-teal-50 no-underline"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
