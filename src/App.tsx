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
import SEO from "./components/SEO";
import StructuredData, {
  generateLocalBusinessData,
  generateOrganizationData,
  generateWebSiteData,
} from "./components/StructuredData";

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
    <>
      <SEO
        title="Kruenz Studio - Professional Photography & 3D Services"
        description="Kruenz Studio offers professional photography services including portrait shoots, event photography, product advertising, and 3D design services. Specializing in wedding, festival, kids, and creative photography. Expert 3D modeling, character design, and animation services."
        keywords="photography studio, professional photographer, portrait photography, event photography, wedding photography, product photography, 3D modeling, 3D animation, character modeling, game art, Mumbai photographer, photography services, 3D design, product design animation"
        url="/"
      />
      <StructuredData data={generateLocalBusinessData()} />
      <StructuredData data={generateOrganizationData()} />
      <StructuredData data={generateWebSiteData()} />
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
    </>
  );
};

// ✅ About Page with SEO
const AboutPage: React.FC = () => (
  <>
    <SEO
      title="About Us - Kruenz Studio"
      description="Learn about Kruenz Studio and Karan Parekh, a professional photographer and 3D artist. Discover our photography and 3D design services, expertise, and creative vision."
      keywords="about kruenz studio, karan parekh photographer, professional photographer, 3D artist, photography studio about, creative photography"
      url="/about"
    />
    <About />
  </>
);

// ✅ Services Page with SEO
const ServicesPage: React.FC = () => (
  <>
    <SEO
      title="Our Services - Kruenz Studio"
      description="Explore our comprehensive photography and 3D design services. From portrait shoots and event photography to 3D modeling and animation, we offer professional creative services."
      keywords="photography services, 3D services, portrait photography, event photography, 3D modeling services, animation services, photography packages"
      url="/servicescard"
    />
    <ServicesCard />
  </>
);

// ✅ Terms Page with SEO
const TermsPage: React.FC = () => (
  <>
    <SEO
      title="Terms & Conditions - Kruenz Studio"
      description="Read our terms and conditions for booking, payment, cancellation, copyright, and delivery policies. Professional guidelines for photography and 3D services."
      keywords="terms and conditions, photography terms, booking policy, cancellation policy, copyright photography"
      url="/terms"
    />
    <Terms />
  </>
);

// ✅ Main App with Routes
const App: React.FC = () => (
  <Router>
    <ScrollToTop /> {/* ✅ Auto scrolls to top on route change */}
    <Header /> {/* ✅ Show header on all pages */}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/servicescard" element={<ServicesPage />} />
      <Route path="/terms" element={<TermsPage />} /> {/* ✅ Terms page route */}
    </Routes>
    <Footer /> {/* ✅ Show footer on all pages */}
  </Router>
);

export default App;