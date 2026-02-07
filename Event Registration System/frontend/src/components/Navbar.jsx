import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-lg font-bold">
          EventReg
        </Link>
        <div className="space-x-4">
          <Link to="/events" className="text-gray-300 hover:text-white">
            Events
          </Link>
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin/create-event" className="text-gray-300 hover:text-white">
                  Create Event
                </Link>
              )}
              <Link to="/my-registrations" className="text-gray-300 hover:text-white">
                My Registrations
              </Link>
              <button onClick={handleLogout} className="text-gray-300 hover:text-white bg-transparent border-none">
                Logout ({user.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white">
                Login
              </Link>
              <Link to="/register" className="text-gray-300 hover:text-white">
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
