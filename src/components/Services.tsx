import React, { useState } from 'react';
import { services, ServiceCategory, ServiceItem } from '../data/serviceData';
import { albumData } from '../data/albumData';
import { motion, AnimatePresence } from 'framer-motion';
import AlbumModal from './AlbumModal';
import { Aperture, Box } from 'lucide-react';

type AlbumData = {
  [category in ServiceCategory]: {
    [title: string]: string[];
  };
};

const normalizeTitle = (str: string) =>
  str
    .toLowerCase()
    .replace(/[\s-]+/g, '')
    .replace(/[^a-z0-9]/g, '')
    .replace(/photography|shoot|photo|render|animation|model|design/g, '')
    .replace(/^3d/i, '3d')
    .trim();

interface ServicesProps {
  activeCategory: ServiceCategory;
  setActiveCategory: React.Dispatch<React.SetStateAction<ServiceCategory>>;
}

const Services: React.FC<ServicesProps> = ({ activeCategory, setActiveCategory }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAlbumTitle, setModalAlbumTitle] = useState('');
  const [modalImages, setModalImages] = useState<string[]>([]);

  const handleCardClick = (title: string) => {
    const categoryAlbums = (albumData as AlbumData)[activeCategory] || {};
    const normalizedTitle = normalizeTitle(title);

    let albumKey =
      Object.keys(categoryAlbums).find(key => normalizeTitle(key) === normalizedTitle) ||
      Object.keys(categoryAlbums).find(
        key =>
          normalizeTitle(key).includes(normalizedTitle) ||
          normalizedTitle.includes(normalizeTitle(key))
      ) ||
      Object.keys(categoryAlbums)[0];

    setModalAlbumTitle(title);
    setModalImages(albumKey ? categoryAlbums[albumKey] || [] : []);
    setIsModalOpen(true);
  };

  const currentServices: ServiceItem[] = services[activeCategory] || [];

  return (
    <section className="relative w-full text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,1)_0%,rgba(15,15,15,0.95)_30%,rgba(30,30,30,0.7)_70%,rgba(60,60,60,0.5)_100%)]" />

      <div className="relative max-w-[1800px] mx-auto px-6 pt-12 pb-20 lg:pt-16 lg:pb-24 lg:px-16">        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12 font-playfair"
        >
          <h2 className="text-4xl md:text-4xl mb-6 text-[clamp(2rem,4vw,3rem)] tracking-tight bg-gradient-to-r from-white via-white to-white bg-clip-text font-glida">
            Our Portfolio
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed font-glida">
            A curated collection of my photography and 3D work, illustrating my ability to combine creativity with technical expertise.
          </p>
        </motion.div>

        {/* Category Switch */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            { key: 'Photo Studio', label: 'Photo Studio', icon: <Aperture className="w-5 h-5" /> },
            { key: '3D Studio', label: '3D Studio', icon: <Box className="w-5 h-5" /> },
          ].map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key as ServiceCategory)}
              className={`relative px-8 py-3 rounded-full font-glida flex items-center gap-2 transition-all duration-300 backdrop-blur-md border/10
                ${activeCategory === cat.key
                  ? 'bg-gradient-to-r from-white/20 to-black-500 text-[#dfce82] shadow-lg shadow-black/30'
                  : 'bg-white/10 text-gray-300 hover:text-[#dfce82] hover:bg-white/20 border border-white/20'
                }`}
            >
              <span className="flex items-center gap-2">{cat.icon}{cat.label}</span>
              {activeCategory === cat.key && (
                <span className="absolute inset-0 rounded-full ring-2 ring-[#aa8344] animate-pulse" />
              )}
            </button>
          ))}
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-10 xl:gap-12 2xl:gap-14 font-glida">
          <AnimatePresence mode="wait">
            {currentServices.map((service, index) => (
              <motion.div
                key={service.title}
                layout
                custom={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCardClick(service.title)}
                className="relative group rounded-2xl overflow-hidden cursor-pointer 
                           bg-gray/10 backdrop-blur-md border border-white/10 
                           hover:border-[#dfce82]/40 transition-all duration-300 
                           shadow-md hover:shadow-[#D4AF37]/10"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-400 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray70 via-gray/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 z-10 backdrop-blur-md bg-gradient-to-b from-gray-900/80 to-black/90">
                  <h3 className="text-lg font-gilda tracking-wide text-white text-center">
                    {service.title}
                  </h3>
                  <div className="h-0.5 w-0 mx-auto group-hover:w-20 bg-[#dfce82] transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AlbumModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        albumTitle={modalAlbumTitle}
        images={modalImages}
      />
    </section>
  );
};

export default Services;