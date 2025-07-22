import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceCategory } from '../App';

interface HeroProps {
  selectedCategory: ServiceCategory;
}

const carousels: Record<ServiceCategory, string[]> = {
  'Photo Studio': [
    "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg",
    "https://images.pexels.com/photos/1236678/pexels-photo-1236678.jpeg",
    "https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg",
    "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg",
    "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg",
    "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg"
  ],
  '3D Studio': []
};

const Hero: React.FC<HeroProps> = ({ selectedCategory }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredPhotos = carousels[selectedCategory] || [];

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (featuredPhotos.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredPhotos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredPhotos]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredPhotos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredPhotos.length) % featuredPhotos.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section
      id="home"
      className="w-full h-[calc(100vh-4rem)] mt-16 bg-black relative overflow-hidden"
    >
      {/* Background Image */}
      {featuredPhotos.length > 0 ? (
        <img
          src={`${featuredPhotos[currentIndex]}?auto=compress&cs=tinysrgb&w=1920&dpr=2`}
          srcSet={`
            ${featuredPhotos[currentIndex]}?auto=compress&cs=tinysrgb&w=768 768w,
            ${featuredPhotos[currentIndex]}?auto=compress&cs=tinysrgb&w=1280 1280w,
            ${featuredPhotos[currentIndex]}?auto=compress&cs=tinysrgb&w=1920 1920w
          `}
          sizes="100vw"
          alt={`Slide ${currentIndex + 1}`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-contain object-center bg-black transition-opacity duration-700 ease-in-out"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white text-lg">
          No images available for this category.
        </div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none z-10" />

      {/* Prev Button */}
      {featuredPhotos.length > 0 && (
        <button
          onClick={prevSlide}
          className="absolute z-20 left-6 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 sm:p-4 rounded-full shadow-md transition"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Next Button */}
      {featuredPhotos.length > 0 && (
        <button
          onClick={nextSlide}
          className="absolute z-20 right-6 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 sm:p-4 rounded-full shadow-md transition"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Slide Indicators */}
      {featuredPhotos.length > 0 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {featuredPhotos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`w-3 h-3 rounded-full border-2 transition ${
                currentIndex === index
                  ? 'bg-[#35b9cd] border-[#45dbc9]'
                  : 'bg-white/40 border-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Hero;
