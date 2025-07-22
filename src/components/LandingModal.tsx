import React from 'react';
import { Camera, Box, X } from 'lucide-react';
import { ServiceCategory } from '../App';

interface LandingModalProps {
  onCategorySelect: (category: ServiceCategory) => void;
  onClose: () => void;
  services?: { label: ServiceCategory; icon?: React.ReactNode }[];
}

const defaultServices: { label: ServiceCategory; icon?: React.ReactNode }[] = [
  { label: 'Photo Studio', icon: <Camera className="w-5 h-5" /> },
  { label: '3D Studio', icon: <Box className="w-5 h-5" /> },
];

const LandingModal: React.FC<LandingModalProps> = ({
  onCategorySelect,
  onClose,
  services = defaultServices,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-6 w-full max-w-md border border-gray-700 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-200 p-1 rounded-full hover:bg-gray-700"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Header Text */}
        <div className="text-center space-y-3 mb-8">
          <h2 className="text-2xl font-bold text-white">
            What are you looking for?
          </h2>
          <p className="text-sm text-gray-400">
            Select a service category to get started
          </p>
        </div>

        {/* Service Buttons */}
        <div className="space-y-3">
          {services.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => onCategorySelect(label)}
              className="w-full flex items-center justify-between px-6 py-4 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-all duration-300 hover:translate-x-1 hover:shadow-lg group"
            >
              <span className="flex items-center gap-3">
                <span className="p-2 bg-gray-600 group-hover:bg-gray-500 rounded-lg transition-colors duration-300">
                  {icon}
                </span>
                <span>{label}</span>
              </span>
              <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                →
              </span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Need help? <span className="text-sky-400 cursor-pointer hover:underline">Contact us</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingModal;