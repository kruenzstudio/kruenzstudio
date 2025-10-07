import React from "react";
import { motion, Variants } from "framer-motion";
import {
  CreditCard,
  CalendarX,
  User,
  Timer,
  MapPin,
  Edit3,
  Copyright,
  Database,
  PackageCheck,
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
    transition: { staggerChildren: 0.2 },
  },
};

// Floating particles background
const floatingParticles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 8,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 20 + 10,
}));

// ================== MAIN COMPONENT ==================
const Terms: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-[#0a0a0a] to-[#0f0c14] text-gray-300 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-40 py-16 font-glida overflow-hidden">

      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        {floatingParticles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute bg-[#f6e27a] rounded-full"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-100vh", opacity: [0, 0.6, 0] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#000_80%)]" />
      </div>

      {/* ================= HEADER ================= */}
      <div className="relative z-10 text-center mb-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex flex-col items-center">
            <img
              src={logo}
              alt="Kruenz Studio"
              className="h-10 sm:h-12 mb-3 drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]"
            />
            <div className="h-px w-40 sm:w-64 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-4 sm:mb-6" />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-glida bg-gradient-to-r from-[#D4AF37] via-[#f6e27a] to-[#D4AF37] bg-clip-text text-transparent mb-3 leading-tight tracking-wide"
          >
            Terms & Conditions
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed px-3"
          >
            Professional guidelines that ensure transparency and a smooth experience for every client.
          </motion.p>
        </motion.div>
      </div>

      {/* ================= SINGLE CARD ================= */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative z-10 max-w-5xl mx-auto backdrop-blur-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-3xl p-6 sm:p-10 md:p-14 shadow-lg"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#f6e27a]/5 via-transparent to-transparent rounded-3xl opacity-60" />
        <div className="relative z-10 space-y-10 text-sm sm:text-base md:text-lg leading-relaxed">
          {termsData.map((section, index) => (
            <Section key={index} title={section.title} icon={section.icon}>
              <ul className="list-disc pl-5 space-y-2">
                {section.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </Section>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// ================== SECTION COMPONENT ==================
const Section = ({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div>
    <h3 className="text-xl sm:text-2xl font-glida text-[#f6e27a] mb-3 flex items-center gap-2">
      <span className="text-[#f6e27a]">{icon}</span>
      {title}
    </h3>
    <div className="text-gray-300">{children}</div>
  </div>
);

// ================== TERMS DATA ==================
const termsData = [
  {
    title: "Booking and Payment",
    icon: <CreditCard className="w-5 h-5" />,
    points: [
      "When you confirm, you accept our terms and conditions, which helps everything run smoothly.",
      "We require a 10–20% booking fee to confirm your photoshoot.",
      "Upon approval of the final image or reel, you will make the full payment to receive your delivery.",
    ],
  },
  {
    title: "Cancellation Policy",
    icon: <CalendarX className="w-5 h-5" />,
    points: [
      "Booking fees will not be refunded if the photoshoot is canceled.",
      "If a photographer cancels an event due to an emergency or equipment failure, they must provide a full refund.",
    ],
  },
  {
    title: "Client’s Responsibility",
    icon: <User className="w-5 h-5" />,
    points: [
      "If a client wants a reference-style shoot, they need to prepare accordingly.",
      "To ensure the best results, the client must arrive on time and cooperate during the shoot.",
      "The photographer is not responsible for reduced coverage due to client delays, uncooperative behavior, or restrictions at locations.",
    ],
  },
  {
    title: "Overtime & Extra Service Charge",
    icon: <Timer className="w-5 h-5" />,
    points: [
      "If the time given is exceeded, there will be an extra fee.",
      "Extra images and reels will be charged at an additional cost.",
    ],
  },
  {
    title: "Travel and Expenses",
    icon: <MapPin className="w-5 h-5" />,
    points: [
      "The client is responsible for extra costs like travel, lodging, or permits.",
    ],
  },
  {
    title: "Editing Photos and Reels",
    icon: <Edit3 className="w-5 h-5" />,
    points: [
      "Please specify any particular editing requests during the shoot.",
      "It’s a good idea to let the client choose the song for their reels.",
      "A re-edit fee will apply if you change your song after editing has started.",
    ],
  },
  {
    title: "Copyright and Usage Rights",
    icon: <Copyright className="w-5 h-5" />,
    points: [
      "A non-commercial license for the images is granted to the client.",
      "A photographer can use photos and reels for their portfolio, depending on the agreement made with the client.",
      "We respect your privacy; personal photos will not be shared if you request it.",
    ],
  },
  {
    title: "Image Storage and Backup",
    icon: <Database className="w-5 h-5" />,
    points: [
      "Final images will be securely stored for 3 months after delivery.",
      "After this period, the responsibility for backup passes to the client.",
    ],
  },
  {
    title: "Final Delivery",
    icon: <PackageCheck className="w-5 h-5" />,
    points: [
      "After the shoot, you will receive the delivery within the discussed time.",
      "Additional changes could delay the delivery.",
      "Raw files are incomplete and not provided by default, but can be provided upon client request.",
      "Your final delivery will be available on Google Drive if your order is less than ₹6000.",
      "Clients with orders over ₹6000 may request a pen drive or hard disk depending on data size.",
    ],
  },
];

export default Terms;