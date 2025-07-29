import React from 'react';
import { Camera, Box, X } from 'lucide-react';
import { ServiceCategory } from '../App';

interface LandingModalProps {
  onCategorySelect: (category: ServiceCategory) => void;
  onClose: () => void;
  services?: { label: ServiceCategory; icon?: React.ReactNode }[];
}

const defaultServices: { label: ServiceCategory; icon?: React.ReactNode }[] = [
  { label: 'Photo Studio', icon: <Camera className="w-5 h-5 text-[#5de7f0]" /> },
  { label: '3D Studio', icon: <Box className="w-5 h-5 text-[#5de7f0]" /> },
];

const LandingModal: React.FC<LandingModalProps> = ({
  onCategorySelect,
  onClose,
  services = defaultServices,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm p-4 font-['Playfair_Display']"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-800 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-[#5de7f0] transition-colors duration-200 p-1 rounded-full"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Welcome Text */}
        <div className="text-center space-y-4 mb-10">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome to <span className="text-[#5de7f0]">Kruenz Studio</span>
          </h1>
          <p className="text-gray-400 font-light">
            A creative sanctuary for photography and 3D artistry
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#5de7f0] to-transparent mx-auto my-2"></div>
          <p className="text-gray-400 text-sm font-light">
            Select your creative journey below
          </p>
        </div>

        {/* Service Buttons */}
        <div className="space-y-4">
          {services.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => onCategorySelect(label)}
              className="w-full flex items-center justify-between px-6 py-5 bg-gradient-to-r from-gray-800/50 to-gray-900/50 hover:from-gray-700/50 hover:to-gray-800/50 text-white font-medium rounded-xl transition-all duration-300 group border border-gray-800 hover:border-[#5de7f0]/30 hover:shadow-[0_0_15px_rgba(93,231,240,0.1)]"
            >
              <span className="flex items-center gap-4">
                <span className="p-2.5 bg-gray-800/80 group-hover:bg-[#5de7f0]/10 rounded-lg transition-all duration-300 border border-gray-700 group-hover:border-[#5de7f0]/20">
                  {icon}
                </span>
                <span className="text-lg font-medium">{label}</span>
              </span>
              <span className="text-gray-500 group-hover:text-[#5de7f0] transition-all duration-300 transform group-hover:translate-x-1 text-xl">
                →
              </span>
            </button>
          ))}
        </div>

        {/* Footer Note */}
        <p className="text-center text-gray-500 text-xs mt-8 font-light">
          Crafting visual stories since 2020
        </p>
      </div>
    </div>
  );
};

export default LandingModal;