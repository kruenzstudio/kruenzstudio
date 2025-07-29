import React, { useState } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ServiceCategory } from '../App';
import logo from '../assets/logo.png';
import symbol from '../assets/Symbol.png';

interface HeaderProps {
  onCategorySelect: (category: ServiceCategory) => void;
}

const Header: React.FC<HeaderProps> = ({ onCategorySelect }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServiceOpen, setIsMobileServiceOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md shadow-md transition-all duration-300 font-playfair">
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">

          {/* Left Logo Section with Symbol + Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src={symbol}
              alt="Symbol Logo"
              className="h-25 w-12 object-contain"
            />
            <img
              src={logo}
              alt="Kruenz Studio Logo"
              className="h-10 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-10 text-lg font-medium">
            <a href="#home" className="relative group transition duration-300">
              <span className="text-white group-hover:text-gray-300">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>

            <Link to="/about" className="relative group transition duration-300">
              <span className="text-white group-hover:text-gray-300">About</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </Link>

            <a href="#contact" className="relative group transition duration-300">
              <span className="text-white group-hover:text-gray-300">Contact</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </a>

            <div className="relative group">
              <button className="flex items-center text-white group-hover:text-gray-300 transition duration-300">
                Service <ChevronDown className="ml-1 h-5 w-5" />
              </button>
              <div className="absolute top-10 left-0 w-44 rounded-xl shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transform transition duration-200 origin-top z-40 bg-black/70 backdrop-blur-md border border-white/10 text-white overflow-hidden">
                {['Photo Studio', '3D Studio'].map((category) => (
                  <button
                    key={category}
                    onClick={() => onCategorySelect(category as ServiceCategory)}
                    className="block w-full text-left px-5 py-3 hover:bg-gray-700 transition"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Social Icons - Desktop */}
          <div className="hidden md:flex space-x-4 text-white">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition">
              <Youtube className="h-5 w-5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-white"
              aria-label="Open Menu"
            >
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Out Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-72 bg-black/70 backdrop-blur-md z-50 shadow-lg transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-6">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white"
            aria-label="Close Menu"
          >
            <X className="h-8 w-8" />
          </button>
        </div>

        <ul className="px-6 space-y-6 text-xl text-white">
          <li>
            <a
              href="#home"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-gray-300 transition transform active:scale-95"
            >
              Home
            </a>
          </li>
          <li>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-gray-300 transition transform active:scale-95"
            >
              About
            </Link>
          </li>
          <li>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-gray-300 transition transform active:scale-95"
            >
              Contact
            </a>
          </li>

          {/* Mobile Services Dropdown */}
          <li>
            <div
              className="flex items-center justify-between cursor-pointer hover:text-gray-300 transition"
              onClick={() => setIsMobileServiceOpen(!isMobileServiceOpen)}
            >
              <span>Service</span>
              <ChevronDown
                className={`h-5 w-5 transition-transform ${
                  isMobileServiceOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            {isMobileServiceOpen && (
              <ul className="mt-2 ml-2 space-y-2">
                {['Photo Studio', '3D Studio'].map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => {
                        onCategorySelect(category as ServiceCategory);
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition transform active:scale-95"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Social Icons - Mobile */}
          <li className="flex space-x-5 mt-6">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition">
              <Youtube className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;