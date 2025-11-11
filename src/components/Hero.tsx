import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceCategory } from '../App';

// photo studio
import ps1 from './herophoto/ps1.jpg';
import ps2 from './herophoto/ps2.jpg';
import ps3 from './herophoto/ps3.jpg';
import ps4 from './herophoto/ps4.jpg';
import ps5 from './herophoto/ps5.jpg';
import ps6 from './herophoto/ps6.jpg';
import ps7 from './herophoto/ps7.jpg';
import ps8 from './herophoto/ps8.jpg';
import ps9 from './herophoto/ps9.jpg';
import ps10 from './herophoto/ps10.jpg';


//3d studio
import d1 from './herophoto/d1.jpg';  
import d2 from './herophoto/d2.jpg';  
import d3 from './herophoto/d3.jpg';  
import d4 from './herophoto/d4.jpg';  
import d5 from './herophoto/d5.jpg';



interface HeroProps {
  selectedCategory: ServiceCategory;
}

const carousels: Record<ServiceCategory, { img: string; caption: string }[]> = {
  'Photo Studio': [
    { img: ps1, caption: 'ps1' },
    { img: ps2, caption: 'ps2' },
    { img: ps3, caption: 'ps3' },
    { img: ps4, caption: 'ps4' },
    { img: ps5, caption: 'ps5' },
    { img: ps6, caption: 'ps6' },
    { img: ps7, caption: 'ps7' },
    { img: ps8, caption: 'ps8' },
    { img: ps9, caption: 'ps9' },
    { img: ps10, caption: 'ps10' },

  ],
  '3D Studio': [
    { img: d1, caption: 'd1' },
    { img: d2, caption: 'd2' },
    { img: d3, caption: 'd3' },
    { img: d4, caption: 'd4' },
    { img: d5, caption: 'd5' },
    
  ],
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

  const nextSlide = () =>
    setCurrentIndex((prev) =>
      featuredPhotos.length > 0 ? (prev + 1) % featuredPhotos.length : 0
    );
  const prevSlide = () =>
    setCurrentIndex((prev) =>
      featuredPhotos.length > 0
        ? (prev - 1 + featuredPhotos.length) % featuredPhotos.length
        : 0
    );

  const swipeHandlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const safeIndex = featuredPhotos.length > 0
    ? Math.min(Math.max(currentIndex, 0), featuredPhotos.length - 1)
    : 0;
  const current = featuredPhotos.length > 0 ? featuredPhotos[safeIndex] : undefined;

  return (
    <section
     id="hero"
     {...swipeHandlers}
     className="m-0 p-0 h-full pt-[65px] 2xl:pt-[81px] bg-black relative overflow-hidden"
     onMouseEnter={() => setIsHovered(true)}
     onMouseLeave={() => setIsHovered(false)}
    >
      {featuredPhotos.length > 0 && current ? (
        <div className="inset-0 w-full h-full flex items-center justify-center bg-black">
          <img
            src={current.img}
            alt={`${selectedCategory} portfolio showcase - ${current.caption || `Featured work ${currentIndex + 1}`} by Kruenz Studio`}
            loading="lazy"
            className="w-full h-full object-fill"
            style={{ objectPosition: 'center' }}
          />
        </div>
      ) : (
        <div className="inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex pointer-events-none">
          No images available
        </div>
      )}

      <div className="inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />

      {featuredPhotos.length > 0 && (
        <>
          <button
            onClick={prevSlide}
            className="hidden sm:block absolute z-20 left-8 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden sm:block absolute z-20 right-8 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </section>
  );
};

export default Hero;
