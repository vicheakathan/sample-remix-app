// components/Navbar.jsx
import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
// import { NavLink } from 'react-router';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 md:flex md:justify-between md:items-center">
        {/* Logo Section */}
        <div className="flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-gray-800">
            Logo
          </a>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <ul
          className={`flex-col md:flex md:flex-row md:items-center md:space-x-8 ${
            isMenuOpen ? 'flex' : 'hidden'
          } mt-4 md:mt-0 space-y-2 md:space-y-0`}
        >
          {/* <li>
            <NavLink to="/" className={"text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300"}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={"text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300"}>About</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={"text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300"}>Contact</NavLink>
          </li>
          <li><NavLink to="/" className={"text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300"}>Home</NavLink></li> */}
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;