import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceCategory } from '../App';

// Import your images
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
import img11 from './herophoto/img11.jpg';
import img12 from './herophoto/img12.jpg';
import img13 from './herophoto/img13.jpg';
import img14 from './herophoto/img14.jpg';
import img15 from './herophoto/img15.jpg';  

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
  '3D Studio': [
    { img: img11, caption: 'img11' },
    { img: img12, caption: 'img12' },
    { img: img13, caption: 'img13' },
    { img: img14, caption: 'img14' },
    { img: img15, caption: 'img15' }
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

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % featuredPhotos.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + featuredPhotos.length) % featuredPhotos.length);

  const swipeHandlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const current = featuredPhotos[currentIndex];

  return (
    <section
     id="hero"
     {...swipeHandlers}
     className="m-0 p-0 w-screen h-full pt-[65px] 2xl:pt-[81px] bg-black relative overflow-hidden"
     onMouseEnter={() => setIsHovered(true)}
     onMouseLeave={() => setIsHovered(false)}
    >
      {featuredPhotos.length > 0 ? (
        <div className="inset-0 w-full h-full flex items-center justify-center bg-black">
          <img
            src={current.img}
            alt={`Slide ${currentIndex + 1}`}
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