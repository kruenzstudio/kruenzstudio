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
  className="w-full h-[1000px] mt-16 bg-black relative overflow-hidden pb-0 flex items-center justify-center"
>
  {featuredPhotos.length > 0 ? (
    <div className="w-full h-full flex items-center justify-center">
     <img
  src={current.img}
  alt={`Slide ${currentIndex + 1}`}
  loading="lazy"
  className="w-full h-full min-h-full object-cover object-center"
/>
    </div>
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white text-lg">
      No images available for this category.
    </div>
  )}

  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none z-10" />

  {/* Arrows */}
  {featuredPhotos.length > 0 && (
    <>
      <button
        onClick={prevSlide}
        className="absolute z-20 left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-3 rounded-full shadow transition"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute z-20 right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-3 rounded-full shadow transition"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </>
  )}

  {/* Indicators */}
  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 z-20">
    {featuredPhotos.map((_, index) => (
      <button
        key={index}
        onClick={() => goToSlide(index)}
        className={`w-3 h-3 rounded-full border-2 transition ${
          currentIndex === index
            ? 'bg-[#35b9cd] border-[#45dbc9]'
            : 'bg-white/40 border-white/60'
        }`}
      />
    ))}
  </div>
</section>
  );
};

export default Hero;
