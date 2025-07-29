import React, { useState, useEffect } from 'react';
import { ServiceCategory } from '../App';
import { albumData } from '../data/albumData';
import { services } from '../data/serviceData';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface ServicesProps {
  selectedCategory: ServiceCategory;
  onOpenAlbum: (title: string, images: string[]) => void;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  },
  hover: { 
    scale: 1.03,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)"
  },
  tap: { scale: 0.98 }
};

const Services: React.FC<ServicesProps> = ({ selectedCategory, onOpenAlbum }) => {
  const [visibleCards, setVisibleCards] = useState(8);
  useEffect(() => {
    setVisibleCards(8);
  }, [selectedCategory]);

  const handleCardClick = (title: string) => {
    const albumKey = title as keyof typeof albumData[typeof selectedCategory];
    const images = albumData[selectedCategory][albumKey];
    if (images) onOpenAlbum(title, images);
  };

  const loadMoreCards = () => {
    setVisibleCards(prev => Math.min(prev + 8, services[selectedCategory].length));
  };

  return (
    <section id="our-services" className="w-full bg-gradient-to-b from-[#0f0f11] to-[#18181b]">
      <div className="max-w-7xl 2xl:max-w-8xl mx-auto px-8 2xl:px-12 py-20 md:py-24 lg:py-28 2xl:py-32">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20 2xl:mb-24 font-playfair bg-white/5 backdrop-blur-md rounded-xl p-8 2xl:p-10 border border-white/10 shadow-xl"
        >
          <h2 className="text-4xl sm:text-5xl 2xl:text-6xl font-bold text-white mb-6">Our Portfolio</h2>
          <p className="text-lg 2xl:text-xl text-gray-300 max-w-3xl 2xl:max-w-4xl mx-auto">
            Explore our exceptional work across different service categories
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10 2xl:gap-12">
          <AnimatePresence>
            {services[selectedCategory].slice(0, visibleCards).map((service, index) => (
              <motion.div
                key={`${service.title}-${index}`}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                variants={cardVariants}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleCardClick(service.title)}
                className="group relative bg-white/5 backdrop-blur-md rounded-xl overflow-hidden shadow-xl hover:shadow-2xl cursor-pointer border border-white/10 hover:border-indigo-500/50 font-playfair transition-all duration-300"
                layout
              >
                <div className="overflow-hidden relative">
                  <img
                    src={service.img}
                    alt={service.title}
                    width={500}
                    height={400}
                    className="w-full h-96 2xl:h-[420px] object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="absolute inset-0 flex items-end p-6 2xl:p-8 z-10">
                  <div className="transform transition-all duration-500 group-hover:-translate-y-2">
                    <h3 className="text-2xl 2xl:text-3xl font-semibold text-white mb-3 drop-shadow-xl">{service.title}</h3>
                    <div className="h-px w-0 bg-indigo-500 group-hover:w-20 transition-all duration-500 delay-100 mb-3" />
                    <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 text-sm 2xl:text-base">
                      Click to view gallery
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visibleCards < services[selectedCategory].length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: visibleCards * 0.03 }}
            className="flex justify-center mt-16 2xl:mt-20"
          >
            <button
              onClick={loadMoreCards}
              className="px-8 2xl:px-10 py-3 2xl:py-4 bg-indigo-600/20 hover:bg-indigo-600/30 backdrop-blur-md border border-indigo-500/50 rounded-lg text-white text-lg 2xl:text-xl transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20"
            >
              Load More
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Services;