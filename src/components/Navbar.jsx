import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600">
          ExpenseTracker
        </Link>
        <div className="flex gap-4">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
            Dashboard
          </Link>
          <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
