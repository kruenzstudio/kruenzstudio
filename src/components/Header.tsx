import React, { useState } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ServiceCategory } from '../App';
import logo from '../assets/logo.png';
import symbol from '../assets/Symbol.png';

interface HeaderProps {
  onCategorySelect: (category: ServiceCategory) => void;
}

const Header: React.FC<HeaderProps> = ({ onCategorySelect }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServiceOpen, setIsMobileServiceOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
    setIsMobileServiceOpen(false);
  };

  const handleHeroClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
    handleLinkClick();
  };

  const handleContactClick = () => {
    const scrollToContact = () => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (location.pathname === '/') {
      scrollToContact();
    } else {
      navigate('/');
      setTimeout(scrollToContact, 300); // Delay for homepage to load
    }

    handleLinkClick();
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md shadow-md transition-all duration-300 font-playfair border-b border-white/10">
      <div className="max-w-screen-3xl mx-auto px-4 sm:px-6 2xl:px-8">
        <div className="flex justify-between items-center h-16 2xl:h-20">

          {/* Left Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 hover:opacity-90 transition-opacity"
            onClick={handleLinkClick}
          >
            <img src={symbol} alt="Symbol Logo" className="h-10 w-10 2xl:h-12 2xl:w-12 object-contain" />
            <img src={logo} alt="Kruenz Studio Logo" className="h-8 2xl:h-10 object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-10 2xl:space-x-14 text-base 2xl:text-lg font-medium">
            <button onClick={handleHeroClick} className="relative group px-2 py-1 transition duration-300">
              <span className="text-white group-hover:text-gray-300">Home</span>
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </button>

            <Link to="/about" onClick={handleLinkClick} className="relative group px-2 py-1 transition duration-300">
              <span className="text-white group-hover:text-gray-300">About</span>
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </Link>

            <button onClick={handleContactClick} className="relative group px-2 py-1 transition duration-300">
              <span className="text-white group-hover:text-gray-300">Contact</span>
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
            </button>

            <div className="relative group px-2 py-1">
              <button className="flex items-center text-white group-hover:text-gray-300 transition duration-300">
                Services <ChevronDown className="ml-1 h-4 w-4 2xl:h-5 2xl:w-5" />
              </button>
              <div className="absolute top-full mt-2 left-0 w-48 2xl:w-56 rounded-xl shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transform transition duration-200 origin-top z-40 bg-black/70 backdrop-blur-md border border-white/10 text-white overflow-hidden">
                {['Photo Studio', '3D Studio'].map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      onCategorySelect(category as ServiceCategory);
                      handleLinkClick();
                    }}
                    className="block w-full text-left px-4 py-2 2xl:py-2.5 hover:bg-gray-700/50 transition text-base 2xl:text-lg"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Social Icons - Desktop */}
          <div className="hidden md:flex space-x-4 2xl:space-x-5 text-white">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition hover:scale-110">
              <Instagram className="h-5 w-5 2xl:h-6 2xl:w-6" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition hover:scale-110">
              <Linkedin className="h-5 w-5 2xl:h-6 2xl:w-6" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition hover:scale-110">
              <Youtube className="h-5 w-5 2xl:h-6 2xl:w-6" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-white hover:opacity-80 transition p-1" aria-label="Open Menu">
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 sm:w-80 bg-black/90 backdrop-blur-md z-50 shadow-lg transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4 sm:p-6">
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:opacity-80 transition p-1" aria-label="Close Menu">
            <X className="h-8 w-8 sm:h-9 sm:w-9" />
          </button>
        </div>

        <ul className="px-6 sm:px-8 space-y-5 sm:space-y-6 text-lg sm:text-xl text-white">
          <li>
            <button onClick={handleHeroClick} className="block w-full text-left hover:text-gray-300 transition transform active:scale-95 py-1 px-3">
              Home
            </button>
          </li>
          <li>
            <Link to="/about" onClick={handleLinkClick} className="block hover:text-gray-300 transition transform active:scale-95 py-1 px-3">
              About
            </Link>
          </li>
          <li>
            <button onClick={handleContactClick} className="block w-full text-left hover:text-gray-300 transition transform active:scale-95 py-1 px-3">
              Contact
            </button>
          </li>

          {/* Mobile Services Dropdown */}
          <li className="pt-1">
            <div className="flex items-center justify-between cursor-pointer hover:text-gray-300 transition py-2 px-3" onClick={() => setIsMobileServiceOpen(!isMobileServiceOpen)}>
              <span>Services</span>
              <ChevronDown className={`h-5 w-5 transition-transform ${isMobileServiceOpen ? 'rotate-180' : ''}`} />
            </div>
            {isMobileServiceOpen && (
              <ul className="mt-2 ml-4 space-y-2 border-l border-white/20 pl-4">
                {['Photo Studio', '3D Studio'].map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => {
                        onCategorySelect(category as ServiceCategory);
                        handleLinkClick();
                      }}
                      className="block w-full text-left px-3 py-2 hover:bg-gray-700/50 rounded transition transform active:scale-95 text-base"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Social Icons - Mobile */}
          <li className="flex space-x-5 pt-6 pl-3">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition hover:scale-110">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition hover:scale-110">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition hover:scale-110">
              <Youtube className="h-6 w-6" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;