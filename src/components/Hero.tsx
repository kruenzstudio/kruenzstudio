import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceCategory } from '../App';

import img1 from './herophoto/img1.jpg';
import img2 from './herophoto/img2.jpg';
import img3 from './herophoto/img3.png';
import img4 from './herophoto/img4.jpg';
import img5 from './herophoto/img5.jpg';
import img6 from './herophoto/img6.jpg';
import img7 from './herophoto/img7.jpg';
import img8 from './herophoto/img8.jpg';
import img9 from './herophoto/img9.jpg';
import img10 from './herophoto/img10.jpg';

interface HeroProps {
  selectedCategory: ServiceCategory;
}

const carousels: Record<ServiceCategory, { img: string; caption: string }[]> = {
  'Photo Studio': [
    { img: img1, caption: 'img1' },
    { img: img2, caption: 'img2' },
    { img: img3, caption: 'img3' },
    { img: img4, caption: 'img4' },
    { img: img5, caption: 'img5' },
    { img: img6, caption: 'img6' },
    { img: img7, caption: 'img7' },
    { img: img8, caption: 'img8' },
    { img: img9, caption: 'img9' },
    { img: img10, caption: 'img10' },
  ],
  '3D Studio': [],
};

const Hero: React.FC<HeroProps> = ({ selectedCategory }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const featuredPhotos = carousels[selectedCategory] || [];

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (featuredPhotos.length === 0 || isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredPhotos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredPhotos, isHovered]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % featuredPhotos.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + featuredPhotos.length) % featuredPhotos.length);
  const goToSlide = (index: number) => setCurrentIndex(index);

  const swipeHandlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const current = featuredPhotos[currentIndex];

  return (
    <section
      id="home"
      {...swipeHandlers}
      className="w-full h-[calc(100vh-60px)] bg-black relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {featuredPhotos.length > 0 ? (
        <div className="absolute inset-0 w-full h-full flex items-end justify-center bg-black">
          <img
            src={current.img}
            alt={`Slide ${currentIndex + 1}`}
            loading="lazy"
            className="w-full h-[90vh] object-cover object-center"
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white text-xl">
          No images available
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />

      {featuredPhotos.length > 0 && (
        <>
          <button
            onClick={prevSlide}
            className="hidden sm:block absolute z-20 left-8 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden sm:block absolute z-20 right-8 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </>
      )}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {featuredPhotos.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 transition-all duration-300 ${
              currentIndex === index
                ? 'bg-[#35b9cd] border-[#45dbc9] scale-125'
                : 'bg-white/40 border-white/60 hover:bg-white/60 hover:scale-110'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;