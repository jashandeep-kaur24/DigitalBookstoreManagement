import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ProfileDropdown = ({
  isOpen,
  setIsOpen,
  user,
  isAdmin,
  handleLogout
}) => {
  useEffect(() => {
    const handleClickOutside = (event) => {
      const dropdownButton = document.getElementById('navbar-dropdown-btn');
      const dropdownMenu = document.getElementById('navbar-dropdown-menu');
      if (
        isOpen &&
        dropdownButton &&
        dropdownMenu &&
        !dropdownButton.contains(event.target) &&
        !dropdownMenu.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="navbar-dropdown-menu"
      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50"
    >
      <div className="px-4 py-2 border-b">
        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
      </div>
      <Link
        to="/profile"
        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 no-underline"
        onClick={() => setIsOpen(false)}
      >
        <i className="bi bi-person text-gray-400"></i>
        Profile
      </Link>
      <Link
        to="/orders"
        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 no-underline"
        onClick={() => setIsOpen(false)}
      >
        <i className="bi bi-box text-gray-400"></i>
        Orders
      </Link>
      <Link
        to="/reviews"
        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 no-underline"
        onClick={() => setIsOpen(false)}
      >
        <i className="bi bi-star text-gray-400"></i>
        My Reviews
      </Link>
      {isAdmin && (
        <Link
          to="/admin"
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 no-underline"
          onClick={() => setIsOpen(false)}
        >
          <i className="bi bi-gear text-gray-400"></i>
          Admin Dashboard
        </Link>
      )}
      <div className="border-t my-1"></div>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
      >
        <i className="bi bi-box-arrow-right text-red-400"></i>
        Sign Out
      </button>
    </div>
  );
};

export default ProfileDropdown;