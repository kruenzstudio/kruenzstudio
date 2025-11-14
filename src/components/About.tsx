// src/pages/About.tsx
import React from "react";
import { motion, Variants } from "framer-motion";
import { Sparkles } from "lucide-react";
import logo from "../assets/logo.png";
import ab1 from "../assets/ab1.jpg";
import ab2 from "../assets/ab2.jpg";
import ab3 from "../assets/ab3.jpg";

/* ---------- FLOATING SPARKLES CONFIG (4K-OPTIMIZED) ---------- */
const floatingSparkles = Array.from({ length: 56 }, (_, i) => {
  const baseSize = Math.random() * 7 + 3;
  return {
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${-6 - Math.random() * 16}vh`,
    delay: Math.random() * 6,
    size: baseSize,
    duration: Math.random() * 14 + 8,
    opacityPeak: Math.random() * 0.7 + 0.3,
  };
});

/* ---------- MOTION VARIANTS ---------- */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.16, duration: 1.0, ease: "easeOut" },
  }),
};

const About: React.FC = () => {
  return (
    <section
      id="about"
      className={`relative w-full min-h-screen flex flex-col items-center justify-start py-2 px-6
                 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-40
                 min-[1600px]:px-48 min-[2000px]:px-64 min-[2600px]:px-96
                 4k:px-160 bg-gradient-to-br from-black via-[#0c0c0f] to-[#0f0c14]
                 font-sans sm:font-serif lg:font-glida 4k:font-['Playfair_Display'] overflow-hidden`}
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,8,8,1)_0%,rgba(15,15,15,0.95)_40%,rgba(25,25,25,0.8)_75%,rgba(45,45,45,0.6)_100%)]"
        />
        {floatingSparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute bg-[#f6e27a] rounded-full shadow-lg shadow-yellow-500/40"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              left: sparkle.left,
              top: "-10vh",
            }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: "120vh",
              opacity: [0, 1, 0],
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
      <div className="relative max-w-[3200px] mx-auto flex flex-col gap-4 xl:gap-2 2xl:gap-20 z-10 w-full
                      min-[1600px]:max-w-[3000px] min-[2000px]:gap-24 4k:gap-36">
        {/* ---------- SIGNATURE ---------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="pt-20 flex justify-center"
        >
          <div className="flex flex-col items-center text-center w-full">
            <div className="flex flex-col items-center text-center w-full mb-2 relative z-15">
        <img src={logo} alt="Kruenz Studio Logo" className="h-12 3xl:h-16 mx-auto drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]" />
        <div className="h-px w-full max-w-lg bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-1"></div>
      </div>
            <p
              className="bg-gradient-to-r from-[#D4AF37] to-[#f6e27a] bg-clip-text text-transparent 
                          text-lg xl:text-xl italic tracking-wide font-glida 4k:text-5xl 4k:font-['Playfair_Display']"
            >
              “Photography is my observation, 3D is my construction.”
            </p>
          </div>
        </motion.div>

        

        {/* ---------- SECTIONS ---------- */}
        <section className="w-full text-white font-glida font-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20
                          min-[1600px]:max-w-[1800px] min-[2000px]:max-w-[2200px] min-[2600px]:max-w-[2600px]
                          4k:max-w-[3200px] min-[1600px]:py-20 min-[2000px]:py-28 4k:py-32">
            <div className="space-y-12 sm:space-y-14 md:space-y-16 lg:space-y-20 xl:space-y-24 2xl:space-y-28
                            min-[1600px]:space-y-32 min-[2000px]:space-y-40 4k:space-y-48 text-base sm:text-lg md:text-xl lg:text-2xl">
              
              <Section
                reverse={false}
                title="Karan Parekh"
                subtitle="Photographer · 3D Artist"
                description="Welcome to Kruenz Studio — where artistry meets precision. I specialize in capturing timeless photographs and creating cutting-edge 3D visuals. Every project is crafted to tell a story, blending creativity with technical expertise."
                img={ab1}
                glow="from-[#0a0a0a]/10 to-[#f6e27a]/10"
                showLine={false}
              />

              <Section
                reverse={true}
                title="Kruenz Photo Studio"
                description="Our photography studio is dedicated to capturing life's most meaningful moments with elegance and creativity. From portraits to events and commercial shoots, we combine artistic vision with technical expertise to deliver timeless images."
                img={ab2}
                glow="from-[#0a0a0a]/10 to-[#f6e27a]/10"
              />

              <Section
                reverse={false}
                title="Kruenz 3D Studio"
                description="Our 3D studio specializes in transforming ideas into stunning visual realities. From product modeling to architectural visualization and animation, we bring precision, creativity, and innovation to every project."
                img={ab3}
                glow="from-[#f6e27a]/10 to-[#0a0a0a]/10"
              />
            </div>
          </div>
        </section>
      </div>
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
  showLine?: boolean;
}

const Section: React.FC<SectionProps> = ({
  reverse = false,
  title,
  subtitle,
  description,
  img,
  glow,
  showLine = true,
}) => {
  return (
    <motion.div
      className={`flex flex-col lg:flex-row items-center gap-8 md:gap-10 lg:gap-14 xl:gap-20 2xl:gap-24 ${
        reverse ? "lg:flex-row-reverse" : ""
      } min-[1600px]:gap-28 min-[2000px]:gap-36 4k:gap-44`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={fadeUp}
    >
      {/* Image */}
      <motion.div
        custom={0}
        variants={fadeUp}
        className="relative w-full lg:w-1/2 flex-shrink-0"
        whileHover={{ scale: 1.035 }}
        transition={{ type: "spring", stiffness: 110, damping: 16 }}
      >
        <div
          className={`absolute -inset-4 md:-inset-5 bg-gradient-to-r ${glow} rounded-2xl blur-2xl opacity-50 -z-10`}
        />
        <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 backdrop-blur-sm">
          <div className="w-full aspect-[3/2] sm:aspect-[16/10] md:aspect-[16/9]">
            <motion.img
              src={img}
              alt={title}
              className="w-full h-full rounded-2xl object-cover
                         max-h-[700px] md:max-h-[820px] lg:max-h-[900px] xl:max-h-[1000px]
                         min-[1600px]:max-h-[1100px] min-[2000px]:max-h-[1250px] 4k:max-h-[1500px]"
              initial={{ opacity: 0, scale: 1.06 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              viewport={{ once: true }}
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>

      {/* Text Content */}
      <motion.div
        className="w-full lg:w-1/2 space-y-4 sm:space-y-1"
        custom={1}
        variants={fadeUp}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-glida bg-gradient-to-r from-[#D4AF37] to-[#f6e27a] bg-clip-text text-transparent leading-tight tracking-tight text-center
                       min-[1600px]:text-6xl min-[2000px]:text-7xl 4k:text-8xl 4k:font-['Playfair_Display']">
          {title}
        </h2>
        {showLine && (
          <div className="h-px w-full max-w-lg bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-4"></div>
        )}


        {subtitle && (
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-3 text-[#dfce82] px-4 py-1 bg-white/5 rounded-full text-sm sm:text-base md:text-lg tracking-wide border border-white/10">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 4k:w-7 4k:h-7" />
              <span className="min-[1600px]:text-xl 4k:text-5xl 4k:font-['Playfair_Display']">{subtitle}</span>
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 4k:w-7 4k:h-7" />
            </div>
          </div>
        )}

        <p className="text-gray-300 sm:text-base md:text-lg lg:text-xl leading-relaxed 4k:leading-[4.5rem]
                      min-[1600px]:text-xl min-[2000px]:text-[1.45rem] 4k:text-[4rem] tracking-widest 4k:font-['Playfair_Display']
                      text-center relative px-4">
          {description}
        </p>
      </motion.div>
    </motion.div>
    
  );
};

export default About;