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
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" }
  },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 }
};

const Services: React.FC<ServicesProps> = ({ selectedCategory, onOpenAlbum }) => {
  const [visibleCards, setVisibleCards] = useState(4);
  useEffect(() => {
    setVisibleCards(4); // Start with fewer cards
  }, [selectedCategory]);

  const handleCardClick = (title: string) => {
    const albumKey = title as keyof typeof albumData[typeof selectedCategory];
    const images = albumData[selectedCategory][albumKey];
    if (images) onOpenAlbum(title, images);
  };

  const loadMoreCards = () => {
    setVisibleCards(prev => Math.min(prev + 4, services[selectedCategory].length));
  };

  return (
    <section id="our-services" className="w-full bg-gradient-to-b from-[#0f0f11] to-[#18181b]">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 lg:py-24">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-16 font-playfair bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 shadow-lg"
          style={{ willChange: 'opacity' }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Portfolio</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore our exceptional work across different service categories
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {services[selectedCategory].slice(0, visibleCards).map((service, index) => (
              <motion.div
                key={`${service.title}-${index}`}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                variants={cardVariants}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleCardClick(service.title)}
                className="group relative bg-white/5 backdrop-blur-md rounded-xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer border border-white/10 hover:border-indigo-500/30 font-playfair"
                style={{ willChange: 'transform, opacity' }}
                layout
              >
                <div className="overflow-hidden relative">
                  <img
                    src={service.img}
                    alt={service.title}
                    width={400}
                    height={320}
                    className="w-full h-80 object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="absolute inset-0 flex items-end p-6 z-10">
                  <div className="transform transition-all duration-300 group-hover:-translate-y-1">
                    <h3 className="text-2xl font-semibold text-white mb-2 drop-shadow-lg">{service.title}</h3>
                    <div className="h-px w-0 bg-indigo-500 group-hover:w-16 transition-all duration-300 delay-75 mb-2" />
                    <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-100 text-sm">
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
            transition={{ delay: visibleCards * 0.05 }}
            className="flex justify-center mt-12"
          >
            <button
              onClick={loadMoreCards}
              className="px-6 py-3 bg-indigo-600/20 hover:bg-indigo-600/30 backdrop-blur-md border border-indigo-500/30 rounded-lg text-white transition-all duration-300"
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