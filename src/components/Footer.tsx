import React from 'react';
import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/kruenz_studio?igsh=MWFlOTJ4Yng1emx0bQ==",
      color: "hover:text-pink-400",
      label: "Instagram"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/your-profile",
      color: "hover:text-sky-400",
      label: "LinkedIn"
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/channel/your-channel",
      color: "hover:text-red-500",
      label: "YouTube"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.footer 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      className="bg-[#1c1e22]/80 backdrop-blur-lg border-t border-[#ffffff10] py-12 px-4 text-gray-400 font-['Playfair_Display']"
    >
      <div className="max-w-screen-xl mx-auto flex flex-col items-center space-y-2">

        {/* Social Links with Animation */}
        <motion.div 
          variants={containerVariants}
          className="flex space-x-5"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${social.color} transition-all duration-300 hover:scale-110`}
                aria-label={social.label}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-7 h-7" />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Footer Text with Animation */}
        <motion.div 
          variants={itemVariants}
          className="text-center text-sm"
        >
          <p className="text-gray-400/80">
            © {currentYear} <span className="text-white font-medium hover:text-indigo-300 transition-colors duration-300">Kruenz Studio</span>. All rights reserved.
          </p>
        </motion.div>

        {/* Optional Additional Links */}
        <motion.div 
          variants={itemVariants}
          className="flex space-x-5 text-xs"
        >
        
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;