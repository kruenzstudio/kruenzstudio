import React, { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface AlbumModalProps {
  isOpen: boolean;
  onClose: () => void;
  albumTitle: string;
  images: string[];
}

const AlbumModal: React.FC<AlbumModalProps> = ({
  isOpen,
  onClose,
  albumTitle,
  images,
}) => {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const nextImage = useCallback(() => {
    if (fullscreenIndex !== null) {
      setFullscreenIndex((prev) => (prev! + 1) % images.length);
    }
  }, [fullscreenIndex, images]);

  const prevImage = useCallback(() => {
    if (fullscreenIndex !== null) {
      setFullscreenIndex((prev) => (prev! - 1 + images.length) % images.length);
    }
  }, [fullscreenIndex, images]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') fullscreenIndex === null ? onClose() : setFullscreenIndex(null);
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    },
    [fullscreenIndex, isOpen, nextImage, prevImage, onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (deltaX > 50) prevImage();
    else if (deltaX < -50) nextImage();
    setTouchStartX(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center">
      <div
        className={`relative w-full max-w-[100vw] h-full overflow-hidden ${
          fullscreenIndex === null ? 'bg-[#18181b] rounded-none shadow-none' : 'bg-black'
        }`}
      >
        {/* Header */}
        {fullscreenIndex === null && (
          <div className="flex justify-between items-center px-6 py-4 sm:px-8 sm:py-5 lg:px-10 text-white bg-[#23262b] border-b border-gray-700 sticky top-0 z-10">
            <h2 className="text-xl sm:text-2xl font-semibold truncate">{albumTitle}</h2>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* Fullscreen Viewer */}
        {fullscreenIndex !== null ? (
          <div
            className="fixed inset-0 z-[101] flex items-center justify-center bg-black"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              onClick={prevImage}
              className="absolute left-4 sm:left-8 p-3 sm:p-4 bg-black/60 hover:bg-black/80 text-white rounded-full z-10"
            >
              <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8" />
            </button>

            <img
              src={images[fullscreenIndex]}
              alt={`Image ${fullscreenIndex + 1}`}
              className="w-full h-full object-contain transition duration-300"
            />

            <button
              onClick={nextImage}
              className="absolute right-4 sm:right-8 p-3 sm:p-4 bg-black/60 hover:bg-black/80 text-white rounded-full z-10"
            >
              <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8" />
            </button>

            <div className="absolute bottom-6 w-full text-center text-gray-300 text-sm">
              {fullscreenIndex + 1} / {images.length}
            </div>

            <button
              onClick={() => setFullscreenIndex(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full transition z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        ) : (
          // Masonry Grid View
          <div className="p-6 sm:p-8 md:p-10 overflow-y-auto max-h-[85vh]">
            <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 2xl:columns-7 gap-5 space-y-5">
              {images.map((src, index) => (
                <button
                  key={index}
                  onClick={() => setFullscreenIndex(index)}
                  className="block w-full overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all transform hover:scale-[1.05]"
                >
                  <img
                    src={src}
                    alt={`Thumb ${index + 1}`}
                    className="w-full h-auto object-cover rounded-xl"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlbumModal;
