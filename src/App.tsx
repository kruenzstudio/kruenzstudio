import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AlbumModal from "./components/AlbumModal";
import About from "./components/About";
import ServicesCard from "./components/ServiceCard";
import Terms from "./components/Terms";
import ScrollToTop from "./components/ScrollToTop";
import { AdminProvider } from "./context/AdminContext";

export type ServiceCategory = "Photo Studio" | "3D Studio";

// ✅ Home Page
const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Photo Studio");

  const [albumModal, setAlbumModal] = useState<{
    isOpen: boolean;
    title: string;
    images: string[];
  }>({
    isOpen: false,
    title: "",
    images: [],
  });

  const handleCloseAlbum = () => {
    setAlbumModal({
      isOpen: false,
      title: "",
      images: [],
    });
  };

  return (
    <div className="min-h-screen bg-[#18181b] text-white font-sans flex flex-col">
      {/* Page Content */}
      <div className="flex-grow">
        {/* 🔗 Hero reacts to activeCategory */}
        <Hero selectedCategory={activeCategory} />
        {/* 🔗 Services can change activeCategory */}
        <Services 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />
        <Contact />
      </div>

      {/* Album Modal */}
      <AlbumModal
        isOpen={albumModal.isOpen}
        onClose={handleCloseAlbum}
        albumTitle={albumModal.title}
        images={albumModal.images}
      />
    </div>
  );
};

// ✅ Main App with Routes
const App: React.FC = () => (
  <AdminProvider>
    <Router>
      <ScrollToTop /> {/* ✅ Auto scrolls to top on route change */}
      <Header /> {/* ✅ Show header on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/servicescard" element={<ServicesCard />} />
        <Route path="/terms" element={<Terms />} /> {/* ✅ Terms page route */}
      </Routes>
      <Footer /> {/* ✅ Show footer on all pages */}
    </Router>
  </AdminProvider>
);

export default App;