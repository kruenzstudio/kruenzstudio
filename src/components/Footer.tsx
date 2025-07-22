import React from 'react';
import { Linkedin, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#23262b] w-full text-center py-6 px-4 text-gray-400 border-t border-[#18181b]">
      {/* Social Icons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
        <a href="#" className="hover:text-sky-400 transition duration-200 flex items-center gap-2">
          <Linkedin className="w-5 h-5 text-sky-400" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
        <a href="#" className="hover:text-sky-400 transition duration-200 flex items-center gap-2">
          <Instagram className="w-5 h-5 text-sky-400" />
          <span className="hidden sm:inline">Instagram</span>
        </a>
        <a href="#" className="hover:text-sky-400 transition duration-200 flex items-center gap-2">
          <Youtube className="w-5 h-5 text-sky-400" />
          <span className="hidden sm:inline">YouTube</span>
        </a>
      </div>

      {/* Footer Text */}
      <p className="text-sm text-gray-400">
        2017 - 2024 © Kerri. Design by <span className="text-white">SRThemes</span>.
      </p>
    </footer>
  );
};

export default Footer;
