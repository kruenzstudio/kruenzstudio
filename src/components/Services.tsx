import React from 'react';
import { ServiceCategory } from '../App';
import { albumData } from '../data/albumData';

interface ServicesProps {
  selectedCategory: ServiceCategory;
  onOpenAlbum: (title: string, images: string[]) => void;
}

const services = {
  'Photo Studio': [
    {
      title: 'Portrait Photography',
      desc: 'Professional portrait sessions that capture your unique personality and style.',
      img: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    },
    {
      title: 'Theme-Based Photography',
      desc: 'Creative themed shoots for fashion, artistic, and conceptual projects.',
      img: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    },
    {
      title: 'Event Photography',
      desc: 'Capture your special moments and celebrations with professional event coverage.',
      img: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
    },
    {
      title: 'Kids Photography',
      desc: 'Playful and natural photography sessions designed specifically for children.',
      img: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    },
    {
      title: 'Wedding Photography',
      desc: 'Comprehensive wedding coverage capturing every precious moment of your special day.',
      img: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg',
    },
    {
      title: 'Prewedding Photography',
      desc: 'Romantic and creative prewedding sessions in beautiful locations.',
      img: 'https://images.pexels.com/photos/1236678/pexels-photo-1236678.jpeg',
    },
    {
      title: 'Engagement Ceremony Shoot',
      desc: 'Document your engagement ceremony with elegant and timeless photography.',
      img: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
    },
    {
      title: 'Festival Photography & Video',
      desc: 'Vibrant coverage of festivals and cultural celebrations with photo and video.',
      img: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
    },
    {
      title: 'Product Photography',
      desc: 'Professional product photography for e-commerce and marketing needs.',
      img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
    },
  ],
  '3D Studio': [
    {
      title: '3D Modeling',
      desc: 'High-quality 3D models for products, characters, and architectural elements.',
      img: 'https://images.pexels.com/photos/1181248/pexels-photo-1181248.jpeg',
    },
    {
      title: 'Product Visualization',
      desc: 'Realistic product renders and visualizations for marketing and presentation.',
      img: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg',
    },
    {
      title: 'Architectural Renders',
      desc: 'Stunning architectural visualizations and interior design renders.',
      img: 'https://images.pexels.com/photos/1181280/pexels-photo-1181280.jpeg',
    },
    {
      title: '3D Animation',
      desc: 'Dynamic 3D animations for promotional videos and presentations.',
      img: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
    },
    {
      title: 'Virtual Tours',
      desc: 'Immersive virtual tour experiences for real estate and businesses.',
      img: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
    },
    {
      title: 'Game Assets',
      desc: 'Professional 3D assets and models designed for gaming applications.',
      img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
    },
  ],
};

const Services: React.FC<ServicesProps> = ({ selectedCategory, onOpenAlbum }) => {
  const handleCardClick = (title: string) => {
    const images = albumData[selectedCategory][title as keyof typeof albumData[typeof selectedCategory]];
    if (images) {
      onOpenAlbum(title, images);
    }
  };

  return (
    <section id="our-services" className="w-full bg-[#18181b]">
      <div className="max-w-[95vw] mx-auto px-6 py-12 md:py-16 lg:py-20">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          Our Protfolio
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-10 gap-y-10">
          {services[selectedCategory].map((service, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(service.title)}
              className="group relative bg-[#23262b] rounded-2xl overflow-hidden shadow-md transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:shadow-xl hover:scale-[1.02] cursor-pointer"
            >
              <div className="overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-72 object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.desc}</p>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out bg-gradient-to-t from-black/70 to-transparent pointer-events-none rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
