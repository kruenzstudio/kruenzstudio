import React, { useState } from 'react';
import { Menu, X, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const navLinks = [
  { label: 'Home', href: '/', type: 'button' },
  { label: 'About Us', href: '/about', type: 'button' },
  { label: 'Services', href: '/servicescard', type: 'button' },
  { label: 'Contact Us', href: '#contact', type: 'button' }
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleHeroClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
    closeMenus();
  };

  const handleServicesClick = () => {
    if (location.pathname === '/servicescard') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/servicescard');
    }
    closeMenus();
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
      setTimeout(scrollToContact, 300);
    }
    closeMenus();
  };

  const handleNavClick = (link: typeof navLinks[number]) => {
    if (link.href === '/') return handleHeroClick();
    if (link.href === '/servicescard') return handleServicesClick();
    if (link.href === '#contact') return handleContactClick();

    // ✅ Direct navigation for About and other pages
    navigate(link.href);
    closeMenus();
  };

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-screen-3xl mx-auto px-4 sm:px-6 2xl:px-8">
        <div className="flex justify-between items-center h-16 2xl:h-20">
          {/* Logo */}
          <Link to="/" onClick={closeMenus} className="flex items-center space-x-3 hover:opacity-90 transition">
            <img src={logo} alt="Kruenz Studio" className="h-8 2xl:h-10" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 space-x-10 2xl:space-x-14 text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed font-gilda">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="nav-link"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social Icons */}
          <div className="hidden md:flex space-x-4 text-white">
            <a href="https://www.instagram.com/kruenz_studio" target="_blank" rel="noopener noreferrer" className="social-icon hover:text-pink-500">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="social-icon hover:text-sky-500">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="social-icon hover:text-red-500">
              <Youtube className="h-5 w-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-white p-1">
              <Menu className="h-8 w-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 sm:w-80 bg-black/90 backdrop-blur-md shadow-lg transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-end p-4">
          <button onClick={closeMenus} className="text-white">
            <X className="h-8 w-8" />
          </button>
        </div>

        <ul className="px-6 space-y-5 text-lg text-white">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button onClick={() => handleNavClick(link)} className="mobile-link">
                {link.label}
              </button>
            </li>
          ))}

          {/* Social Icons Mobile */}
          <li className="flex space-x-5 pt-6">
            <a href="https://www.instagram.com/kruenz_studio" target="_blank" rel="noopener noreferrer" className="social-icon hover:text-pink-500">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer" className="social-icon hover:text-sky-500">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="https://www.youtube.com/channel/your-channel" target="_blank" rel="noopener noreferrer" className="social-icon hover:text-red-500">
              <Youtube className="h-6 w-6" />
            </a>
          </li>
        </ul>
      </div>

      {/* Styles */}
      <style>{`
        .nav-link {
          position: relative;
          padding: 0.25rem 0.5rem;
          color: white;
          transition: color 0.3s;
        }
        .nav-link:hover {
          color: #e5e7eb;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%);
          height: 2px;
          width: 0;
          background: #dfce82 ;
          transition: width 0.3s;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .social-icon {
          transition: all 0.3s ease;
        }
        .social-icon:hover {
          transform: scale(1.15);
          filter: drop-shadow(0 0 6px currentColor);
        }
        .mobile-link {
          display: block;
          width: 100%;
          text-align: left;
          padding: 0.5rem 0.75rem;
          border-radius: 0.375rem;
          transition: background 0.3s;
        }
        .mobile-link:hover {
          background: rgba(255,255,255,0.1);
        }
      `}</style>
    </nav>
  );
};

export default Header;