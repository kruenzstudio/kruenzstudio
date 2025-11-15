// src/pages/About.tsx
import React from "react";
import { motion, Variants } from "framer-motion";
import { Sparkles } from "lucide-react";
import logo from "../assets/logo.png";
import ab1 from "../assets/ab1.jpg";
import ab2 from "../assets/ab2.jpg";
import ab3 from "../assets/ab3.jpg";
// Floating sparkles configuration
const floatingSparkles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 6,
  size: Math.random() * 6 + 5,
  duration: Math.random() * 16 + 10,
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
      className="relative w-full min-h-screen flex flex-col items-center justify-between py-8 px-8
                 xl:px-20 2xl:px-32 min-[2560px]:px-48 min-[3840px]:px-64
                 bg-gradient-to-br from-black via-[#0c0c0f] to-[#0f0c14] font-glida overflow-hidden"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dark vignette */}
       <div className={`absolute -inset-4 md:-inset-5 bg-gradient-to-r rounded-2xl blur-2xl opacity-50 -z-10`}/>
        <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 backdrop-blur-sm">
          <div className="w-full aspect-[4/2] sm:aspect-[16/10] md:aspect-[16/9]"></div>
        </div>


        {/* Floating sparkles */}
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
      <div className="relative w-full mx-auto flex flex-col gap-5 xl:gap-10 2xl:gap-20 min-[2560px]:gap-20 z-10 px-4 xl:px-8 2xl:px-12 min-[2560px]:px-16 min-[3840px]:px-20">
        {/* ---------- SIGNATURE ---------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="pt-20 min-[2560px]:pt-10 min-[3840px]:pt-40 flex justify-center"
        >
          <div className="flex flex-col items-center text-center w-full">
            <motion.img
              src={logo}
              alt="Kruenz Studio Logo"
              className="h-12 xl:h-14 2xl:h-16 min-[2560px]:h-20 min-[3840px]:h-24 mx-auto drop-shadow-[0_0_25px_rgba(212,175,55,0.6)]"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <div className="h-px w-full max-w-2xl min-[2560px]:max-w-4xl min-[3840px]:max-w-5xl bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-2 min-[2560px]:my-3 min-[3840px]:my-8" />
            <p
              className="bg-gradient-to-r from-[#D4AF37] to-[#f6e27a] bg-clip-text text-transparent 
                          text-xl xl:text-2xl 2xl:text-3xl min-[2560px]:text-4xl min-[3840px]:text-2xl italic tracking-wide font-glida"
            >
              “Photography is my observation, 3D is my construction.”

            </p>
          </div>
        </motion.div>

        {/* ---------- SECTIONS ---------- */}
        <div className="space-y-16 xl:space-y-24 2xl:space-y-32 min-[2560px]:space-y-40 min-[3840px]:space-y-48 text-2xl text">
          <Section
            reverse={false}
            title="Karan Parekh"
            subtitle="Photographer · 3D Artist"
            description="Welcome to Kruenz Studio — where artistry meets precision. I specialize in capturing timeless photographs and creating cutting-edge 3D visuals. Every project is crafted to tell a story, blending creativity with technical expertise."
            img= {ab1}
            glow="from-[#0a0a0a]/40 to-[#f6e27a]/40"
          />

          <Section
            reverse={true}
            title="Kruenz Photo Studio"
            description="Our photography studio is dedicated to capturing life's most meaningful moments with elegance and creativity. From portraits to events and commercial shoots, we combine artistic vision with technical expertise to deliver timeless images."
            img={ab2}
            glow="from-[#0a0a0a]/40 to-[#f6e27a]/40"
          />

          <Section
            reverse={false}
            title="Kruenz 3D Studio"
            description="Our 3D studio specializes in transforming ideas into stunning visual realities. From product modeling to architectural visualization and animation, we bring precision, creativity, and innovation to every project."
            img={ab3}
            glow="from-[#f6e27a]/30 to-[#0a0a0a]/30"
          />
        </div>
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
}

const Section: React.FC<SectionProps> = ({
  reverse = false,
  title,
  subtitle,
  description,
  img,
}) => {
  return (
    <motion.div
      className={`flex flex-col lg:flex-row items-center gap-10 xl:gap-20 2xl:gap-28 min-[2560px]:gap-32 min-[3840px]:gap-40 ${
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
        className="relative w-full lg:w-1/2 xl:w-2/5 2xl:w-2/5 min-[2560px]:w-2/5 min-[3840px]:w-2/5 flex-shrink-0 mb-3"
        whileHover={{ scale: 1.04 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
      >
        <div
          className={`absolute -inset-4 bg-gradient-to-r  rounded-2xl blur-2xl opacity-50 -z-10`}
        />
        <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/10 backdrop-blur-sm">
          <motion.img
            src={img}
            alt={title}
            className="w-full h-auto rounded-2xl object-cover max-h-[700px] xl:max-h-[800px] 2xl:max-h-[900px] min-[2560px]:max-h-[1100px] min-[3840px]:max-h-[1300px]"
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
        className="w-full lg:w-1/2 xl:w-3/5 2xl:w-3/5 min-[2560px]:w-3/5 min-[3840px]:w-3/5 text-center space-y-2 min-[2560px]:space-y-8 min-[3840px]:space-y-10 flex-1"
        custom={1}
        variants={fadeUp}
      >
        <h2 className="text-4xl sm:text-4xl xl:text-5xl 2xl:text-7xl min-[2560px]:text-8xl min-[3840px]:text-9xl font-glida bg-gradient-to-r from-[#D4AF37] to-[#f6e27a] bg-clip-text text-transparent leading-tight tracking-tight underline decoration-[#D4AF37] decoration-2 min-[2560px]:decoration-3 min-[3840px]:decoration-4 underline-offset-4 min-[2560px]:underline-offset-6 min-[3840px]:underline-offset-8">
          {title}
        </h2>
        {subtitle && (
          <div className="inline-flex items-center justify-center gap-2 text-[#dfce82] mb-5 min-[2560px]:mb-6 min-[3840px]:mb-8 px-6 min-[2560px]:px-8 min-[3840px]:px-12 py-2 min-[2560px]:py-3 min-[3840px]:py-4 bg-white/5 rounded-full text-base xl:text-lg 2xl:text-xl min-[2560px]:text-2xl min-[3840px]:text-3xl tracking-wider border border-white/10">
            <Sparkles className="w-5 h-5 min-[2560px]:w-6 min-[2560px]:h-6 min-[3840px]:w-8 min-[3840px]:h-8" />
            {subtitle}
            <Sparkles className="w-5 h-5 min-[2560px]:w-6 min-[2560px]:h-6 min-[3840px]:w-8 min-[3840px]:h-8" />
          </div>
        )}

        <p className="text-gray-300 text-lg sm:text-xl xl:text-2xl 2xl:text-3xl min-[2560px]:text-4xl min-[3840px]:text-5xl leading-relaxed min-[2560px]:leading-relaxed min-[3840px]:leading-relaxed font-glida tracking-normal text-center relative px-8 min-[2560px]:px-12 min-[3840px]:px-16">
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default About;
