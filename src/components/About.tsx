// src/pages/About.tsx
import React from "react";
import { motion, Variants } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

// Floating sparkles configuration
const floatingSparkles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 6,
  size: Math.random() * 5 + 4,
  duration: Math.random() * 14 + 10,
}));

// Motion Variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 1.2, ease: "easeOut" },
  }),
};

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex flex-col items-center justify-between py-5 px-6 xl:px-16 2xl:px-24 3xl:px-32 
                 bg-gradient-to-br from-black via-[#0c0c0f] to-[#0f0c14] font-gilda overflow-hidden"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] 
                        from-transparent via-black/80 to-black" />

        {/* Floating sparkles */}
        {floatingSparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute bg-[#f6e27a] rounded-full shadow-lg shadow-yellow-500/40"
            style={{ 
              width: sparkle.size, 
              height: sparkle.size, 
              left: sparkle.left,
              top: '-10vh' // Start above the viewport
            }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ 
              y: "120vh", // Move down past the viewport
              opacity: [0, 1, 0] 
            }}
            transition={{
              duration: sparkle.duration,
              repeat: Infinity,
              delay: sparkle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative max-w-[1900px] mx-auto flex flex-col gap-16 lg:gap-28 z-10 w-full ">
        {/* ---------- SIGNATURE ---------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="pt-2 flex justify-center"
        >
          <div className="flex flex-col items-center text-center w-full">
            <motion.img
              src={logo}
              alt="Kruenz Studio Logo"
              className="h-14 3xl:h-20 mx-auto drop-shadow-[0_0_25px_rgba(212,175,55,0.6)]"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-4" />
            <p className="bg-gradient-to-r from-[#D4AF37] to-[#f6e27a] bg-clip-text text-transparent 
                          text-base italic tracking-wide font-light">
              “Capturing moments today, crafting memories for tomorrow.”
            </p>
          </div>
        </motion.div>

        {/* ---------- SECTIONS ---------- */}
        <div className="space-y-10 lg:space-y-20 ">
          <Section
            reverse={false}
            title="Karan Parekh"
            subtitle="Photographer · 3D Artist"
            description="Welcome to Kruenz Studio — where artistry meets precision. I specialize in capturing timeless photographs and creating cutting-edge 3D visuals. Every project is crafted to tell a story, blending creativity with technical expertise."
            img="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&dpr=1"
            glow="from-[#0a0a0a]/40 to-[#f6e27a]/40"
          />

          <Section
            reverse={true}
            title="Kruenz Photo Studio"
            description="Our photography studio is dedicated to capturing life's most meaningful moments with elegance and creativity. From portraits to events and commercial shoots, we combine artistic vision with technical expertise to deliver timeless images."
            img="https://images.pexels.com/photos/2749481/pexels-photo-2749481.jpeg?auto=compress&cs=tinysrgb&w=600"
            glow="from-[#0a0a0a]/30 to-[#f6e27a]/30"
          />

          <Section
            reverse={false}
            title="Kruenz 3D Studio"
            description="Our 3D studio specializes in transforming ideas into stunning visual realities. From product modeling to architectural visualization and animation, we bring precision, creativity, and innovation to every project."
            img="https://cdn.pixabay.com/photo/2022/01/27/17/35/podium-6972685_1280.jpg"
            glow="from-[#f6e27a]/30 to-[#0a0a0a]/30"
          />
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="w-full flex justify-center items-center py-2 border-t border-white/10 mt-10 z-10"
      >
        <Link
          to="/terms"
          className="text-xl font-gilda text-[#b8860b] hover:text-[#f6e27a] transition-colors duration-300"
        >
          Terms & Conditions
        </Link>
      </motion.footer>
    </section>
  );
};

/* ================= REUSABLE SECTION COMPONENT ================= */
interface SectionProps {
  reverse?: boolean;
  title: string;
  subtitle?: string;
  description: string;
  img: string;
  glow: string;
}

const Section: React.FC<SectionProps> = ({
  reverse = false,
  title,
  subtitle,
  description,
  img,
  glow,
}) => {
  return (
    <motion.div
      className={`flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 xl:gap-28 ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Image */}
      <motion.div
  custom={0}
  variants={fadeUp}
  className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl flex-shrink-0" // Reduced max widths
  whileHover={{ scale: 1.03 }}
  transition={{ type: "spring", stiffness: 100, damping: 15 }}
>
  <div
    className={`absolute -inset-3 bg-gradient-to-r ${glow} rounded-2xl blur-xl opacity-50 -z-10`} // Reduced inset
  />
  <div className="relative overflow-hidden rounded-xl shadow-lg border border-white/10 backdrop-blur-sm">
    <motion.img
      src={img}
      alt={title}
      className="w-full h-auto rounded-xl object-cover max-h-[400px] lg:max-h-[350px]" // Added max-height
      initial={{ opacity: 0, scale: 1.1 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
      loading="lazy"
    />
  </div>
</motion.div>
      {/* Text Content */}
      <motion.div
        className="max-w-3xl text-justify lg:text-left space-y-6 flex-1"
        custom={1}
        variants={fadeUp}
      >
        {subtitle && (
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-[#dfce82] mb-2 px-4 py-2 bg-white/5 rounded-full text-sm tracking-wider border border-white/10">
            <Sparkles className="w-4 h-4" />
            {subtitle}
            <Sparkles className="w-4 h-4" />
          </div>
        )}
        <h2 className="text-4xl lg:text-4xl font-gilda font-normal bg-gradient-to-r from-[#D4AF37] to-[#f6e27a] bg-clip-text text-transparent leading-tight">
          {title}
        </h2>
        <p className="text-gray-300 text-lg lg:text-xl leading-relaxed font-gilda tracking-wide">
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default About;