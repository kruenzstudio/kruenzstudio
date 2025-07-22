import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LandingModal from './components/LandingModal';
import AlbumModal from './components/AlbumModal';
import About from './components/About'; // new route page

export type ServiceCategory = 'Photo Studio' | '3D Studio';

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Photo Studio');
  const [showModal, setShowModal] = useState(true);
  const [albumModal, setAlbumModal] = useState<{
    isOpen: boolean;
    title: string;
    images: string[];
  }>({
    isOpen: false,
    title: '',
    images: []
  });

  const handleCategorySelect = (category: ServiceCategory) => {
    setSelectedCategory(category);
    setShowModal(false);
    setTimeout(() => {
      document.getElementById('our-services')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  const handleOpenAlbum = (title: string, images: string[]) => {
    setAlbumModal({
      isOpen: true,
      title,
      images
    });
  };

  const handleCloseAlbum = () => {
    setAlbumModal({
      isOpen: false,
      title: '',
      images: []
    });
  };

  return (
    <div className="min-h-screen bg-[#18181b] text-white font-sans">
      <Header onCategorySelect={handleCategorySelect} />
      <Hero selectedCategory={selectedCategory} />
      {/* About section REMOVED here */}
      <Services selectedCategory={selectedCategory} onOpenAlbum={handleOpenAlbum} />
      <Contact />
      <Footer />

      {showModal && (
        <LandingModal 
          onCategorySelect={handleCategorySelect}
          onClose={() => setShowModal(false)}
        />
      )}

      <AlbumModal
        isOpen={albumModal.isOpen}
        onClose={handleCloseAlbum}
        albumTitle={albumModal.title}
        images={albumModal.images}
      />
    </div>
  );
};

const App: React.FC = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </Router>
);

export default App;
