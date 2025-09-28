// src/pages/Terms.tsx
import React from "react";
import { motion, Variants } from "framer-motion";
import {
  CreditCard,
  Copyright,
  Shield,
  FileCheck,
  Layers,
  FileOutput,
  Lock,
  DollarSign,
  AlertTriangle,
  Aperture,
  Box,
  Sparkles,
  Calendar,
  Download,
  Globe,
} from "lucide-react";
import logo from "../assets/logo.png";

// ================== ANIMATION VARIANTS ==================
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const staggerContainer: Variants = {
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Floating particles background
const floatingParticles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 8,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 20 + 10,
}));

// ================== MAIN COMPONENT ==================
const Terms: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-[#0a0a0a] to-[#0f0c14] text-gray-300 px-6 md:px-16 py-10 font-gilda overflow-hidden">
      
      {/* ================= ENHANCED BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none">
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        {/* Floating particles */}
        {floatingParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute bg-[#f6e27a] rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              left: particle.left,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-100vh", opacity: [0, 0.6, 0] }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
          />
        ))}
        
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-radial-gradient(at_center_center,transparent_0%,black_70%)" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* ================= ENHANCED HEADER ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-5"
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center mb-5"
          >
            <img 
              src={logo} 
              alt="Kruenz Studio" 
              className="h-12 mb-5 drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]" 
            />
            <div className="h-px w-64 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-5" />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-4xl font-glida bg-gradient-to-r from-[#D4AF37] via-[#f6e27a] to-[#D4AF37] bg-clip-text text-transparent mb-3 leading-tight"
          >
            Terms & Conditions
          </motion.h1>
          
          <motion.p
            variants={fadeUp}
            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Professional guidelines that ensure exceptional service delivery and protect both our studio and valued clients.
          </motion.p>
        </motion.div>

        {/* ================= PHOTO STUDIO SECTION ================= */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.div
            variants={fadeUp}
            className="relative group"
          >
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-[#D4AF37]/10 to-[#f6e27a]/5 rounded-full border border-[#D4AF37]/30 mb-6">
                <Aperture className="w-6 h-6 text-[#f6e27a]" />
                <span className="text-2xl font-bold text-[#f6e27a]">Photo Studio</span>
                <Sparkles className="w-6 h-6 text-[#f6e27a]" />
              </div>
              <p className="text-gray-400 text-lg">Professional photography services and guidelines</p>
            </div>

            {/* Content Card */}
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/10 to-transparent rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-8">
                    <Clause
                      icon={<CreditCard className="w-7 h-7" />}
                      title="Booking & Payments"
                      text="A non-refundable booking fee secures your shoot date. Balance due on shoot day. Confirmation upon fee receipt."
                      features={["50% booking fee required", "Balance due on shoot day", "Instant confirmation"]}
                    />
                    <Clause
                      icon={<Calendar className="w-7 h-7" />}
                      title="Cancellations & Rescheduling"
                      text="7-day notice for rescheduling. Emergencies handled case-by-case. We prioritize client convenience."
                      features={["7-day reschedule policy", "Emergency considerations", "Flexible arrangements"]}
                    />
                    <Clause
                      icon={<Download className="w-7 h-7" />}
                      title="Deliverables & Turnaround"
                      text="Digital delivery within agreed timeline. Professional editing included. RAW files available on request."
                      features={["Digital delivery", "2-3 week turnaround", "Professional editing"]}
                    />
                  </div>
                  <div className="space-y-8">
                    <Clause
                      icon={<Copyright className="w-7 h-7" />}
                      title="Copyright & Usage Rights"
                      text="We retain intellectual property. Clients receive personal usage rights. Portfolio usage unless specified."
                      features={["We retain copyright", "Personal usage rights", "Portfolio inclusion"]}
                    />
                    <Clause
                      icon={<Shield className="w-7 h-7" />}
                      title="Liability & Assurance"
                      text="Covered for unforeseen circumstances. Professional equipment backup. Client satisfaction guaranteed."
                      features={["Weather contingencies", "Equipment backup", "Satisfaction guarantee"]}
                    />
                    <Clause
                      icon={<FileCheck className="w-7 h-7" />}
                      title="Agreement Acceptance"
                      text="Booking confirms acceptance of all terms. Transparent communication. Professional service guaranteed."
                      features={["Automatic acceptance", "Transparent terms", "Professional service"]}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* ================= 3D STUDIO SECTION ================= */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          <motion.div
            variants={fadeUp}
            className="relative group"
          >
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-[#f6e27a]/10 to-[#D4AF37]/5 rounded-full border border-[#f6e27a]/30 mb-6">
                <Box className="w-6 h-6 text-[#f6e27a]" />
                <span className="text-2xl font-bold text-[#e8db99]">3D Studio</span>
                <Globe className="w-6 h-6 text-[#0f0e0d]" />
              </div>
              <p className="text-gray-400 text-lg">3D modeling, animation, and visualization services</p>
            </div>

            {/* Content Card */}
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
              <div className="absolute -inset-4 bg-gradient-to-l from-[#f6e27a]/10 to-transparent rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-8">
                    <Clause
                      icon={<Layers className="w-7 h-7" />}
                      title="Project Scope & Revisions"
                      text="Clear project scope agreement. Limited revisions included. Major changes may incur additional charges."
                      features={["Scope agreement", "Limited revisions", "Change management"]}
                    />
                    <Clause
                      icon={<FileOutput className="w-7 h-7" />}
                      title="File Formats & Delivery"
                      text="Industry-standard formats. Source files available separately. Professional quality assurance."
                      features={["Standard formats", "Source files option", "Quality checked"]}
                    />
                    <Clause
                      icon={<Lock className="w-7 h-7" />}
                      title="Intellectual Property"
                      text="We retain 3D asset rights. Client usage rights granted. Portfolio display unless specified."
                      features={["We retain IP", "Client usage rights", "Portfolio display"]}
                    />
                  </div>
                  <div className="space-y-8">
                    <Clause
                      icon={<DollarSign className="w-7 h-7" />}
                      title="Payments & Refunds"
                      text="50% advance to start work. Balance on delivery. Refunds for unstarted work only."
                      features={["50% advance", "Balance on delivery", "Refund policy"]}
                    />
                    <Clause
                      icon={<AlertTriangle className="w-7 h-7" />}
                      title="Liability & Support"
                      text="Technical issue support. Client feedback management. Professional project delivery."
                      features={["Technical support", "Feedback management", "Professional delivery"]}
                    />
                    <Clause
                      icon={<FileCheck className="w-7 h-7" />}
                      title="Agreement Acceptance"
                      text="Project commencement confirms terms. Clear communication. Quality results guaranteed."
                      features={["Project confirmation", "Clear communication", "Quality guarantee"]}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* ================= FOOTER ================= */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20 pt-8 border-t border-white/10"
        >
          <p className="text-gray-400 text-lg">
            Last updated: {new Date().getFullYear()} • Kruenz Studio
          </p>
          <p className="text-gray-500 text-sm mt-2">
            For questions, contact us at{" "}
            <span className="text-[#f6e27a]">info@kruenzstudio.com</span>
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

// ================== ENHANCED CLAUSE COMPONENT ==================
const Clause = ({
  icon,
  title,
  text,
  features = [],
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  features?: string[];
}) => (
  <motion.div 
    className="group cursor-pointer"
    whileHover={{ y: -2 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-white/5 transition-all duration-300">
      <div className="flex-shrink-0 p-2 bg-gradient-to-br from-[#D4AF37]/20 to-[#f6e27a]/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
        <div className="text-[#f6e27a]">
          {icon}
        </div>
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold text-[#f6e27a] mb-2 group-hover:text-[#D4AF37] transition-colors">
          {title}
        </h3>
        <p className="text-gray-300 leading-relaxed mb-3">{text}</p>
        {features.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {features.map((feature, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-[#D4AF37]/10 text-[#f6e27a] text-xs rounded-full border border-[#D4AF37]/20"
              >
                {feature}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

export default Terms;