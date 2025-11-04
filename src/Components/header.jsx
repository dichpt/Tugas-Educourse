import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-900">
            TechSolutions
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-600 hover:text-gray-900'} py-2 transition-colors`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`${isActive('/about') ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-600 hover:text-gray-900'} py-2 transition-colors`}
            >
              About
            </Link>
            <Link 
              to="/services" 
              className={`${isActive('/services') ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-600 hover:text-gray-900'} py-2 transition-colors`}
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              className={`${isActive('/contact') ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-600 hover:text-gray-900'} py-2 transition-colors`}
            >
              Contact
            </Link>
          </nav>

          <button 
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-5 h-0.5 bg-gray-600 mb-1 transition-all"></div>
            <div className="w-5 h-0.5 bg-gray-600 mb-1 transition-all"></div>
            <div className="w-5 h-0.5 bg-gray-600 transition-all"></div>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2 mt-4">
              <Link 
                to="/" 
                className={`${isActive('/') ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} px-3 py-2 rounded transition-colors`}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className={`${isActive('/about') ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} px-3 py-2 rounded transition-colors`}
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/services" 
                className={`${isActive('/services') ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} px-3 py-2 rounded transition-colors`}
                onClick={() => setMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/contact" 
                className={`${isActive('/contact') ? 'bg-gray-100 text-gray-900' : 'text-gray-600'} px-3 py-2 rounded transition-colors`}
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;