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
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md shadow-md transition-all duration-300 font-playfair border-b border-white/10">
      <div className="max-w-screen-2xl mx-auto px-6 2xl:px-8">
        <div className="flex justify-between items-center h-24 2xl:h-28">

          {/* Left Logo Section with Symbol + Logo */}
          <Link to="/" className="flex items-center space-x-4 hover:opacity-90 transition-opacity">
            <img
              src={symbol}
              alt="Symbol Logo"
              className="h-14 w-14 2xl:h-16 2xl:w-16 object-contain"
            />
            <img
              src={logo}
              alt="Kruenz Studio Logo"
              className="h-12 2xl:h-14 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-12 2xl:space-x-16 text-lg 2xl:text-xl font-medium">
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
                Services <ChevronDown className="ml-1 h-5 w-5 2xl:h-6 2xl:w-6" />
              </button>
              <div className="absolute top-12 2xl:top-14 left-0 w-52 2xl:w-60 rounded-xl shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transform transition duration-200 origin-top z-40 bg-black/70 backdrop-blur-md border border-white/10 text-white overflow-hidden">
                {['Photo Studio', '3D Studio'].map((category) => (
                  <button
                    key={category}
                    onClick={() => onCategorySelect(category as ServiceCategory)}
                    className="block w-full text-left px-5 py-3 2xl:py-3.5 hover:bg-gray-700/50 transition text-lg 2xl:text-xl"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Social Icons - Desktop */}
          <div className="hidden md:flex space-x-5 2xl:space-x-6 text-white">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition hover:scale-110">
              <Instagram className="h-6 w-6 2xl:h-7 2xl:w-7" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition hover:scale-110">
              <Linkedin className="h-6 w-6 2xl:h-7 2xl:w-7" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition hover:scale-110">
              <Youtube className="h-6 w-6 2xl:h-7 2xl:w-7" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-white hover:opacity-80 transition"
              aria-label="Open Menu"
            >
              <Menu className="h-9 w-9" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Out Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-80 2xl:w-96 bg-black/90 backdrop-blur-md z-50 shadow-lg transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-6 2xl:p-8">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white hover:opacity-80 transition"
            aria-label="Close Menu"
          >
            <X className="h-9 w-9 2xl:h-10 2xl:w-10" />
          </button>
        </div>

        <ul className="px-8 2xl:px-10 space-y-7 2xl:space-y-8 text-xl 2xl:text-2xl text-white">
          <li>
            <a
              href="#home"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-gray-300 transition transform active:scale-95 py-1"
            >
              Home
            </a>
          </li>
          <li>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-gray-300 transition transform active:scale-95 py-1"
            >
              About
            </Link>
          </li>
          <li>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-gray-300 transition transform active:scale-95 py-1"
            >
              Contact
            </a>
          </li>

          {/* Mobile Services Dropdown */}
          <li className="pt-2">
            <div
              className="flex items-center justify-between cursor-pointer hover:text-gray-300 transition py-2"
              onClick={() => setIsMobileServiceOpen(!isMobileServiceOpen)}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-6 w-6 2xl:h-7 2xl:w-7 transition-transform ${
                  isMobileServiceOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            {isMobileServiceOpen && (
              <ul className="mt-3 ml-4 space-y-3 2xl:space-y-4 border-l border-white/20 pl-4">
                {['Photo Studio', '3D Studio'].map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => {
                        onCategorySelect(category as ServiceCategory);
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-700/50 rounded transition transform active:scale-95 text-lg 2xl:text-xl"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Social Icons - Mobile */}
          <li className="flex space-x-6 2xl:space-x-7 pt-6 2xl:pt-8">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition hover:scale-110">
              <Instagram className="h-7 w-7 2xl:h-8 2xl:w-8" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition hover:scale-110">
              <Linkedin className="h-7 w-7 2xl:h-8 2xl:w-8" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition hover:scale-110">
              <Youtube className="h-7 w-7 2xl:h-8 2xl:w-8" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;