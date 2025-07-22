import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 md:px-8 bg-[#2f2f35] w-full min-h-screen flex items-center"
    >
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-16">
        {/* Image */}
        <motion.img
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1"
          className="w-full max-w-xs sm:max-w-sm md:max-w-xs lg:max-w-md h-auto rounded-2xl shadow-2xl object-cover"
          alt="Kruenz Studio Portrait"
        />

        {/* Text Content */}
        <motion.div
          className="max-w-2xl text-center md:text-left space-y-6"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Title Block */}
          <div className="space-y-2">
            <h2 className="text-sm text-[#5de7f0] font-semibold uppercase tracking-widest">
              About Me
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-snug">
              Karan Parekh
            </h3>
          </div>

          {/* Description */}
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            Welcome to <span className="text-[#5de7f0] font-semibold">Kruenz Studio</span> — where every photo tells a story.
            I’m <span className="font-medium text-white">Karan</span>, a passionate photographer capturing authentic
            moments with creativity and care.
          </p>

          {/* Highlights */}
          <ul className="list-disc list-inside text-gray-300 text-sm sm:text-base space-y-1 pl-1">
            <li>Portraits & Events</li>
            <li>Kids & Family Moments</li>
            <li>Pre-Weddings & Celebrations</li>
            <li>Product & Pet Shoots</li>
          </ul>

          {/* Closing Line */}
          <p className="text-gray-400 text-base sm:text-lg">
            Let’s frame your world with emotion, style, and timeless beauty.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
