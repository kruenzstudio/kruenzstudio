// src/pages/ServicesCard.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  Video,
  PartyPopper,
  Package,
  Monitor,
  Baby,
  Palette,
  ShoppingBag,
  Sparkles,
  Aperture,
  Box,
  ChevronRight,
  Cat,
  Heart
} from 'lucide-react';
import logo from '../assets/logo.png';
import { Link } from "react-router-dom";

const photoStudioServices = [
  {
    title: 'Portrait Shoot',
    description: `Professional portraits that highlight personality, style, and emotion — perfect for personal, family, or creative needs.

• Capture Emotions
• Portfolio Shoot
• Candid Shoot
• Family and Group Portrait
• Makeup Shoot`,
    icon: <Camera />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Product & Advertising Shoot',
    description: `Creative product photography that enhances brand appeal, highlights key features, and attracts customers.

• Single Product
• Group Product
• Advertising Shoot
• E-Commerce Shoot
• Lifestyle Product Shoot`,
    icon: <ShoppingBag />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Event Shoot',
    description: `The art of capturing moments, people, and the atmosphere of any event:

• Wedding Shoot
• Ring Ceremony Shoot
• Birthday Party Shoot
• Corporate Shoot
• Special Occasion Shoot
• School/College Event Shoot`,
    icon: <Video />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Festival Shoot',
    description: `A photography session that captures the celebratory, colorful, and emotional atmosphere of a festival:

• Ganesha Agman Shoot
• Carnival Shoot
• Janmashtami Shoot
• Navratri Shoot
• Dhuleti Shoot`,
    icon: <PartyPopper />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Prewedding & Maternity Shoot',
    description: `Beautifully crafted shoots that capture love, joy, and timeless moments — from prewedding stories to maternity memories.

• Couple Photoshoot
• Reels Shoot
• Prewedding Highlight
• Maternity Shoot`,
    icon: <Heart />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Kids Photography',
    description: `Playful and candid captures that preserve the innocence, joy, and charm of childhood moments.

• Kids Portrait
• Outdoor Shoot
• Reels Shoot`,
    icon: <Baby />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Creative & Fantasy Photography',
    description: `Brings imaginary worlds to life through a blend of storytelling, meticulous planning, and digital artistry:

• Creative Portrait
• Long Exposure Shoot
• Concept Art Shoot`,
    icon: <Palette />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Pets Photography',
    description: `Beautifully preserves our cherished memories with pets by capturing their unique personalities:

• Single Pet Shoot
• Group of Pets Shoot`,
    icon: <Cat />,
    gradient: 'from-gray-400',
  },
];

const studio3DServices = [
  {
    title: '3D Design for Animation',
    description: `Bring characters and worlds to life with dynamic 3D animation-ready assets.

• ardsurface modeling
• non organic modeling
• Character modeling
• vehicles modeling
• Environment modeling
• Animation Video`,
    icon: <Package />,
    gradient: 'from-gray-400',
  },
  {
    title: '3D Product Design',
    description: `Transform ideas into stunning 3D product visuals for marketing & prototyping.

• Product Design & animation
• Product animation
• Clothe Design
• Jewellery Modeling 
• 3D Modeling/Sculpting for 3D Print
• High-quality renders for ads
• Prototyping & concept design`,
    icon: <Monitor />,
    gradient: 'from-gray-400',
  },
  {
    title: 'Game Art',
    description: `High-quality 3D assets optimized for immersive gaming experiences.

• Environment Modeling
• Game Character modeling
• 3D rendering for Game trailer
• Textured assets for real-time engines
• Weapons, props, & environments`,
    icon: <Package />,
    gradient: 'from-gray-400',
  },
];

const ServicesCard: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'photo' | '3d'>('photo');

  const services = activeCategory === 'photo' ? photoStudioServices : studio3DServices;

  const accent = '#efe494'; // gold shade
  const phoneNumber = '+919426665595';

  return (
    <div className="min-h-screen pt-10 pb-6 px-6 md:px-12 max-w-7xl mx-auto bg-gradient-to-br from-black-900 via-gray-900 to-black relative overflow-hidden flex flex-col justify-between">
      {/* Background decorative elements */}
      <div className="inset-0 bg-[radial-gradient(circle_at_top_left,rgba(30,30,30,0.8)_0%,rgba(10,10,10,0.9)_40%,rgba(0,0,0,1)_100%)] pointer-events-none" />
     
      {/* Logo */}
      <div className="flex flex-col items-center text-center w-full mb-5 relative z-15">
        <img src={logo} alt="Kruenz Studio Logo" className="h-12 3xl:h-14 mx-auto" />
        <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-2"></div>
      </div>   

      {/* Header */}
      <div className="text-center mb-5 relative z-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center text-[#dfce82] mb-6 px-4  bg-[#efe494]/10 rounded-full"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-gilda tracking-wider">OUR PREMIUM SERVICES</span>
          <Sparkles className="w-4 h-4" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-gilda text-center mb-5 text-white"
        >
          Creative Excellence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-300 mx-auto text-lg md:text-xl font-gilda whitespace-nowrap"
        >
          Where imagination meets precision — delivering exceptional visual experiences
        </motion.p>
      </div>

      {/* Category Switch */}
      <motion.div
        className="flex flex-wrap justify-center gap-5 mb-8 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {[
          { key: 'photo', label: 'Photo Studio', icon: <Aperture className="w-5 h-5" /> },
          { key: '3d', label: '3D Studio', icon: <Box className="w-5 h-5" /> },
        ].map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key as 'photo' | '3d')}
            className={`relative px-8 py-3 rounded-full font-gilda flex items-center gap-2 transition-all duration-300 backdrop-blur-md border border-white/10
              ${
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-white/20 to-black-500 text-[#dfce82] shadow-lg shadow-black/30'
                  : 'bg-white/10 text-gray-300 hover:text-[#dfce82] hover:bg-white/20'
              }`}
          >
            <span className="flex items-center gap-2">
              {cat.icon}
              {cat.label}
            </span>
            {activeCategory === cat.key && (
              <span className="absolute inset-0 rounded-full ring-2 ring-[#aa8344] animate-pulse" />
            )}
          </button>
        ))}
      </motion.div>

      {/* Service Cards */}
      <motion.div
        key={activeCategory}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 relative z-10 mb-6 font-gilda"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            className="relative group overflow-hidden rounded-2xl shadow-xl border border-white/10 hover:border-[#efe494]/40 transition-all duration-500 h-full"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className="relative h-full p-4 rounded-2xl bg-gradient-to-b from-black/80 to-black/40 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  {React.cloneElement(service.icon, { className: 'w-7 h-7', color: accent })}
                  <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                </div>
                <p className="text-gray-300 mb-8 leading-relaxed whitespace-pre-line">
                  {service.description}
                </p>
              </div>
              <motion.a
                href={`https://wa.me/${phoneNumber.replace('+', '')}?text=Hi, I am interested in your ${service.title}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-gradient-to-r from-[#aa8344] to-[#efe494]/90 text-black font-baskerville px-5 py-2 rounded-full shadow-lg flex items-center gap-2 hover:gap-3 transition-all duration-300 group/btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Book Now / Inquiry</span>
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Small Footer */}
      <footer className="w-full flex justify-center items-center py-4 border-t border-white/10 mt-6">
        <Link
          to="/terms"
          className="align-text-bottom font-gilda text-[#b8860b] hover:text-[#f6e27a] transition-colors"
        >
          Terms & Conditions
        </Link>
      </footer>
    </div>
  );
};

export default ServicesCard;