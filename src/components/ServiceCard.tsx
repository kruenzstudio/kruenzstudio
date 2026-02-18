import React, { useState } from "react";
import { motion } from "framer-motion";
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
  Heart,
} from "lucide-react";
import logo from "../assets/logo.png";

const photoStudioServices = [
  {
    title: "Portrait Shoot",
    description: `Professional portraits that highlight personality, style, and emotion — perfect for personal, family, or creative needs.

• Capture Emotions
• Portfolio Shoot
• Candid Shoot
• Family and Group Portrait
• Makeup Shoot`,
    icon: <Camera />,
    gradient: "from-gray-400",
  },
  {
    title: "Product & Advertising Shoot",
    description: `Creative product photography that enhances brand appeal, highlights key features, and attracts customers.

• Single Product
• Group Product
• Advertising Shoot
• E-Commerce Shoot
• Lifestyle Product Shoot`,
    icon: <ShoppingBag />,
    gradient: "from-gray-400",
  },
  {
    title: "Event Shoot",
    description: `The art of capturing moments, people, and the atmosphere of any event:

• Wedding Shoot
• Ring Ceremony Shoot
• Birthday Party Shoot
• Corporate Shoot
• Special Occasion Shoot
• School/College Event Shoot`,
    icon: <Video />,
    gradient: "from-gray-400",
  },
  {
    title: "Festival Shoot",
    description: `A photography session that captures the celebratory, colorful, and emotional atmosphere of a festival:

• Ganesha Agman Shoot
• Carnival Shoot
• Janmashtami Shoot
• Navratri Shoot
• Dhuleti Shoot`,
    icon: <PartyPopper />,
    gradient: "from-gray-400",
  },
  {
    title: "Prewedding & Maternity Shoot",
    description: `Beautifully crafted shoots that capture love, joy, and timeless moments — from prewedding stories to maternity memories.

• Couple Photoshoot
• Reels Shoot
• Prewedding Highlight
• Maternity Shoot`,
    icon: <Heart />,
    gradient: "from-gray-400",
  },
  {
    title: "Kids Photography",
    description: `Playful and candid captures that preserve the innocence, joy, and charm of childhood moments.

• Kids Portrait
• Outdoor Shoot
• Reels Shoot`,
    icon: <Baby />,
    gradient: "from-gray-400",
  },
  {
    title: "Creative & Fantasy Photography",
    description: `Brings imaginary worlds to life through a blend of storytelling, meticulous planning, and digital artistry:

• Creative Portrait
• Long Exposure Shoot
• Concept Art Shoot`,
    icon: <Palette />,
    gradient: "from-gray-400",
  },
  {
    title: "Pets Photography",
    description: `Beautifully preserves our cherished memories with pets by capturing their unique personalities:

• Single Pet Shoot
• Group of Pets Shoot`,
    icon: <Cat />,
    gradient: "from-gray-400",
  },
];

const studio3DServices = [
  {
    title: "3D Design for Animation",
    description: `Bring characters and worlds to life with dynamic 3D animation-ready assets.

• Hardsurface modeling
• Non organic modeling
• Character modeling
• Vehicles modeling
• Environment modeling
• Animation Video`,
    icon: <Package />,
    gradient: "from-gray-400",
  },
  {
    title: "3D Product Design",
    description: `Transform ideas into stunning 3D product visuals for marketing & prototyping.

• Product Design  
• Product animation
• Clothe Design
• Jewellery Modeling 
• 3D Modeling/Sculpting for 3D Print
• High-quality renders for ads`,
    icon: <Monitor />,
    gradient: "from-gray-400",
  },
  {
    title: "Game Art",
    description: `High-quality 3D assets optimized for immersive gaming experiences.

• Environment Modeling
• Game Character modeling
• 3D Animation for Game trailer
• 3D Assets for real-time engines
• Props & environment design`,
    icon: <Package />,
    gradient: "from-gray-400",
  },
];

const ServicesCard: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"photo" | "3d">("photo");

  const services =
    activeCategory === "photo" ? photoStudioServices : studio3DServices;

  const accent = "#efe494"; // gold shade
  const phoneNumber = "+919426665595";

  return (
    <div className="min-h-screen pt-28 pb-12 px-4 md:px-10 lg:px-16 xl:px-20 2xl:px-24 mx-auto bg-gradient-to-br from-black via-[#0a0a0a] to-[#0f0f14] relative overflow-hidden flex flex-col justify-between font-glida">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(30,30,30,0.8)_0%,rgba(10,10,10,0.9)_40%,rgba(0,0,0,1)_100%)] pointer-events-none" />

      {/* Logo */}
      <div className="flex flex-col items-center text-center w-full mb-5 relative z-15">
        <img
          src={logo}
          alt="Kruenz Studio Logo"
          className="h-12 xl:h-16 mx-auto drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]"
        />
        <div className="h-px w-full max-w-lg bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-4"></div>
      </div>

      {/* Header */}
      <div className="text-center mb-10 relative z-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center text-[#dfce82] mb-4 px-6 py-2 bg-[#efe494]/10 rounded-full border border-[#D4AF37]/30 backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4" />
          <span className="mx-2 text-sm md:text-base tracking-widest font-glida">
            OUR PREMIUM SERVICES
          </span>
          <Sparkles className="w-4 h-4" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl  xl:text-4xl font-glida bg-gradient-to-r from-[#D4AF37] via-[#f6e27a] to-[#D4AF37] bg-clip-text text-transparent mb-5"
        >
          Creative Excellence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-300 max-w-3xl mx-auto text-lg md:text-xl xl:text-2xl leading-relaxed"
        >
          Where imagination meets precision — delivering exceptional visual
          experiences
        </motion.p>
      </div>

      {/* Category Switch */}
      <motion.div
        className="flex flex-wrap justify-center gap-6 mb-14 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {[
          {
            key: "photo",
            label: "Photo Studio",
            icon: <Aperture className="w-5 h-5" />,
          },
          { key: "3d", label: "3D Studio", icon: <Box className="w-5 h-5" /> },
        ].map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key as "photo" | "3d")}
            className={`relative px-4 sm:px-10 py-2 sm:py-3.5 rounded-full font-glida flex items-center gap-2 transition-all duration-300 backdrop-blur-md border border-white/10
              ${
                activeCategory === cat.key
                  ? "bg-gradient-to-r from-[#D4AF37]/30 to-[#f6e27a]/10 text-[#f6e27a] shadow-[0_0_30px_rgba(212,175,55,0.25)]"
                  : "bg-white/5 text-gray-300 hover:text-[#f6e27a] hover:bg-white/10"
              }`}
          >
            {cat.icon}
            {cat.label}
            {activeCategory === cat.key && (
              <span className="absolute inset-0 rounded-full ring-2 ring-[#D4AF37]/60 animate-pulse" />
            )}
          </button>
        ))}
      </motion.div>

      {/* Service Cards (UNCHANGED) */}
      <motion.div
        key={activeCategory}
        className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 3xl:grid-cols-5 relative z-10 mb-16 font-glida px-4 sm:px-8 md:px-12 lg:px-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            className="relative group overflow-hidden rounded-2xl shadow-xl border border-white/10 hover:border-[#efe494]/40 transition-all duration-500 min-h-[420px] sm:min-h-[440px] md:min-h-[460px] lg:min-h-[480px] xl:min-h-[500px] flex flex-col justify-between"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`}
            />
            <div className="relative h-full p-4 rounded-2xl bg-gradient-to-b from-black/80 to-black/40 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  {React.cloneElement(service.icon, {
                    className: "w-7 h-7",
                    color: accent,
                  })}
                  <h2 className="text-2xl font-glida text-white">
                    {service.title}
                  </h2>
                </div>
                <p className="text-gray-300 mb-8 leading-relaxed whitespace-pre-line">
                  {service.description}
                </p>
              </div>
              <motion.a
                href={`https://wa.me/${phoneNumber.replace(
                  "+",
                  ""
                )}?text=Hi, I am interested in your ${service.title}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-gradient-to-r from-[#aa8344] to-[#efe494]/90 text-black font-glida px-5 py-2 rounded-full shadow-lg flex items-center gap-2 hover:gap-3 transition-all duration-300 group/btn"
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
    </div>
  );
};

export default ServicesCard;
