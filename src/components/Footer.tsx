// src/components/Footer.tsx
import React from "react";
import { Instagram, Linkedin, Youtube, Mail } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/kruenz_studio?igsh=MWFlOTJ4Yng1emx0bQ==",
      color: "hover:shadow-[0_0_25px_#ee2a7b]",
      label: "Instagram",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/your-profile",
      color: "hover:shadow-[0_0_25px_#0077b5]",
      label: "LinkedIn",
    },
    {
      icon: Youtube,
      href: "https://youtube.com/@kruenz_studio?si=tTLPUFQ-sKd3q2hB",
      color: "hover:shadow-[0_0_25px_#ff0000]",
      label: "YouTube",
    },
    {
      icon: Mail,
      href: "mailto:contact@kruenzstudio.com",
      color: "hover:shadow-[0_0_25px_#f59e0b]",
      label: "Email",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 140, damping: 16 },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      className="relative bg-gradient-to-b from-black via-[#0e0e0e] to-black 
                 border-t border-[#ffffff15] py-5 px-6 text-gray-300"
    >
      {/* Background glow accent */}
      <div className="inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_70%)]"></div>

      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 relative z-10">
        {/* Social Links */}
        <motion.div
          variants={containerVariants}
          className="flex flex-wrap justify-center gap-3"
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
                aria-label={social.label}
                className={`relative p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 
                            overflow-hidden group transition-all duration-500 hover:scale-110 ${social.color}`}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300" />
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent 
                                 translate-x-[-100%] group-hover:translate-x-[200%] 
                                 transition-transform duration-700 ease-out -skew-x-12"></span>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Footer Text & Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col items-center text-center w-full"
        >
          {/* Logo */}
          <img src={logo} alt="Kruenz Studio" className="h-10 mx-auto" />

          {/* Animated divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="h-px w-full max-w-sm bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-1 origin-center"
          />

          {/* Copyright */}
          <p className="text-sm text-gray-400 font-glida">
            © {new Date().getFullYear()} <span className="font-glida">Kruenz Studio</span> · All Rights Reserved
          </p>

          {/* Terms link */}
          <Link
            to="/terms"
            className="text-2xs font-glida text-[#D4AF37] hover:text-white transition-colors duration-300 mt-1"
          >
            Terms & Conditions
          </Link>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;