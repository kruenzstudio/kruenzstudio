import React, { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Download } from 'lucide-react';

interface AlbumModalProps {
  isOpen: boolean;
  onClose: () => void;
  albumTitle: string;
  images: string[];
}

const AlbumModal: React.FC<AlbumModalProps> = ({ isOpen, onClose, albumTitle, images }) => {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Navigation functions
  const nextImage = useCallback(() => {
    if (fullscreenIndex !== null) {
      setIsZoomed(false);
      setFullscreenIndex((prev) => (prev! + 1) % images.length);
    }
  }, [fullscreenIndex, images]);

  const prevImage = useCallback(() => {
    if (fullscreenIndex !== null) {
      setIsZoomed(false);
      setFullscreenIndex((prev) => (prev! - 1 + images.length) % images.length);
    }
  }, [fullscreenIndex, images]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          fullscreenIndex === null ? onClose() : setFullscreenIndex(null);
        }
      }
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === ' ' || e.key === 'Enter') {
        if (fullscreenIndex === null && images.length > 0) {
          setFullscreenIndex(0);
        }
      }
    },
    [fullscreenIndex, isOpen, isZoomed, nextImage, prevImage, onClose, images]
  );

  // Touch gestures for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || isZoomed) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (deltaX > 50) prevImage();
    else if (deltaX < -50) nextImage();
    setTouchStartX(null);
  };

  // Zoom functionality
  const handleZoom = (e: React.MouseEvent) => {
    if (fullscreenIndex === null) return;
    
    const container = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - container.left) / container.width) * 100;
    const y = ((e.clientY - container.top) / container.height) * 100;
    
    setZoomPosition({ x, y });
    setIsZoomed(!isZoomed);
  };

  // Download image
  const handleDownload = () => {
    if (fullscreenIndex === null) return;
    const link = document.createElement('a');
    link.href = images[fullscreenIndex];
    link.download = `${albumTitle}-${fullscreenIndex + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg flex items-center justify-center animate-fadeIn font-['Playfair_Display']">
      <div
        className={`relative w-full h-full overflow-hidden flex flex-col ${
          fullscreenIndex === null ? 'bg-[#0f0f12]' : 'bg-black'
        }`}
      >
        {/* Header */}
        {fullscreenIndex === null && (
          <div className="flex justify-between items-center px-6 py-4 text-white bg-[#0f0f12] border-b border-gray-800 sticky top-0 z-10">
            <h2 className="text-xl font-medium tracking-wide text-[#5de7f0]">{albumTitle}</h2>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white/10 rounded-full transition hover:text-[#5de7f0]"
              aria-label="Close gallery"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* Fullscreen Viewer */}
        {fullscreenIndex !== null ? (
          <div
            className="absolute inset-0 z-[101] flex items-center justify-center bg-black"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-6 p-3 bg-black/60 hover:bg-[#5de7f0]/30 text-white rounded-full z-10 transition-all hover:scale-110 shadow-lg"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            {/* Main Image with Zoom */}
            <div 
              className="relative w-full h-full flex items-center justify-center cursor-zoom-in"
              onClick={handleZoom}
            >
              <img
                src={images[fullscreenIndex]}
                alt={`${albumTitle} - Image ${fullscreenIndex + 1}`}
                className={`max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 ease-out ${
                  isZoomed ? 'scale-150' : 'scale-100'
                }`}
                style={{
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  maxHeight: '100vh',
                  maxWidth: '100vw'
                }}
              />
            </div>

            <button
              onClick={nextImage}
              className="absolute right-6 p-3 bg-black/60 hover:bg-[#5de7f0]/30 text-white rounded-full z-10 transition-all hover:scale-110 shadow-lg"
              aria-label="Next image"
            >
              <ChevronRight className="h-7 w-7" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/70 text-gray-200 text-sm rounded-full backdrop-blur-sm">
              {fullscreenIndex + 1} / {images.length}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-6 right-6 flex gap-3">
              <button
                onClick={handleDownload}
                className="p-2.5 bg-black/60 hover:bg-[#5de7f0]/30 rounded-full z-10 transition-all hover:scale-110"
                aria-label="Download image"
              >
                <Download className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                className="p-2.5 bg-black/60 hover:bg-[#5de7f0]/30 rounded-full z-10 transition-all hover:scale-110"
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
              >
                <Maximize2 className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => setFullscreenIndex(null)}
                className="p-2.5 bg-black/60 hover:bg-[#5de7f0]/30 rounded-full z-10 transition-all hover:scale-110"
                aria-label="Exit fullscreen"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        ) : (
          /* Thumbnail Grid View */
          <div className="p-6 overflow-y-auto flex-1">
            <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
              {images.map((src, index) => (
                <div key={index} className="mb-4 group relative">
                  <button
                    onClick={() => setFullscreenIndex(index)}
                    className="block w-full overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <img
                      src={src}
                      alt={`${albumTitle} - Thumbnail ${index + 1}`}
                      className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white text-sm font-medium tracking-wide">View Full Image</span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlbumModal;