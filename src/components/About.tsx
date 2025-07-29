import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 md:px-8 bg-black w-full min-h-screen flex items-center font-['Playfair_Display']"
    >
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-16">
        {/* Image */}
        <motion.img
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1"
          alt="Kruenz Studio Portrait"
          className="w-full max-w-xs sm:max-w-sm md:max-w-xs lg:max-w-md h-auto rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] object-cover"
        />

        {/* Text Content */}
        <motion.div
          className="max-w-2xl text-center md:text-left space-y-6"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <h2 className="text-sm text-[#5de7f0] font-semibold uppercase tracking-widest">
              About Me
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-snug">
              Karan Parekh
            </h3>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-gray-300 text-lg sm:text-xl leading-relaxed"
          >
            Welcome to <span className="text-[#5de7f0] font-semibold">Kruenz Studio</span> — where every photo tells a story.
            I'm <span className="font-medium text-white">Karan</span>, a passionate photographer capturing authentic
            moments with creativity and care.
          </motion.p>

          {/* Highlights List */}
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="list-disc list-inside text-gray-300 text-lg space-y-2 pl-4"
          >
            <li>Portraits & Events</li>
            <li>Kids & Family Moments</li>
            <li>Pre-Weddings & Celebrations</li>
            <li>Product & Pet Shoots</li>
          </motion.ul>

          {/* Closing Line */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-gray-400 text-lg sm:text-xl italic"
          >
            Let's frame your world with emotion, style, and timeless beauty.
          </motion.p>

          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 text-base font-medium rounded-full border border-white/20 text-white hover:bg-white/10 transition duration-300 backdrop-blur-md hover:scale-105"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;