import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // To get current path for active link styling

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 
    ${location.pathname === path
      ? 'bg-indigo-700 text-white' // Active link styling
      : 'text-slate-100 hover:bg-slate-700 hover:text-indigo-300' // Inactive link styling
    }`;

  return (
    <nav className="bg-slate-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-3xl font-extrabold text-indigo-400 hover:text-indigo-300 transition-colors duration-200">
          Eventify
        </Link>
        <div className="flex items-center space-x-2 md:space-x-4">
          <Link to="/" className={navLinkClass('/')}>
            Events
          </Link>
          <Link to="/upcoming-events" className={navLinkClass('/upcoming-events')}>
            Upcoming Events
          </Link>
          <Link to="/host-event" className={navLinkClass('/host-event')}>
            Host an Event
          </Link>

          {user ? (
            <>
              {isAdmin && (
                <Link to="/admin/dashboard" className={navLinkClass('/admin/dashboard')}>
                  Admin Dashboard
                </Link>
              )}
              <Link to="/dashboard" className={navLinkClass('/dashboard')}>
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-colors duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={navLinkClass('/login')}>
                Login
              </Link>
              <Link to="/register" className={navLinkClass('/register')}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;