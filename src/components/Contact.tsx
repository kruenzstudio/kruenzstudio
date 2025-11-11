import React from "react";
import { motion, Variants } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Instagram } from "lucide-react";
import whatsappQR from "../whatsapp-qr.png";
import instagramQR from "../instagram-qr.png";

// ✅ Type-safe Variants with easing cast
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.2,
      ease: [0.42, 0, 0.58, 1] as [number, number, number, number],
    },
  }),
};

const Contact: React.FC = () => {
  return (
    <section
  id="contact"
  className="pt-16 pb-24 px-6 md:px-12 bg-gradient-to-br from-[#0a0a0b] via-[#0f1011] to-[#070709] 
             w-full text-white font-baskerville relative overflow-hidden"
>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNkZmNlODIiIHN0cm9rZS13aWR0aD0iMC41Ij48cGF0aCBkPSJNMCwwIEw2MCw2ME02MCwwIEwwLDYwIi8+PC9nPjwvc3ZnPg==')]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-[clamp(2rem,4vw,3.5rem)] tracking-tight bg-gradient-to-r from-white via-white to-white bg-clip-text font-glida">
            Let&apos;s Connect
          </h2>
          <p
  className="
    text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 
    text-gray-200 
    max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl 
    mx-auto 
    leading-relaxed sm:leading-loose 
    font-glida 
    text-center 
    px-4 sm:px-6 md:px-8 lg:px-12 
    tracking-wide
  "
>
  I would be delighted to connect with you. Whether you're looking for services from our photo studio or 3D studio, feel free to reach out.
</p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 font-glida md:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: <Phone className="text-[#dfce82] h-10 w-10 mb-4" />,
              title: "Call Us",
              info: "+91 9426665595",
              link: "tel:+91 9426665595",
            },
            {
              icon: <Mail className="text-[#dfce82] h-10 w-10 mb-4" />,
              title: "Email Us",
              info: "kruenzstudio@gmail.com",
              link: "mailto:kruenzstudio@gmail.com",
            },
            {
              icon: <MapPin className="text-[#dfce82] h-10 w-10 mb-4" />,
              title: "Location",
              info: "Navsari, Gujarat",
              link: "https://maps.google.com?q=Navsari,Gujarat",
            },
          ].map(({ icon, title, info, link }, i) => (
            <motion.a
              key={i}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              custom={i}
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
              viewport={{ once: true }}
              className="group bg-gradient-to-b from-white/5 to-transparent hover:from-white/10 border border-[#dfce82]/30 
                backdrop-blur-xl rounded-xl p-8 flex flex-col items-center text-center 
                transition-all duration-500 hover:-translate-y-2 shadow-lg hover:shadow-xl hover:shadow-[#dfce82]/10 font-baskerville"
            >
              <div className="transform group-hover:scale-110 transition-transform duration-300 mb-2">
                {icon}
              </div>
              <h4 className="text-xl font-glida mt-2 text-white mb-2">
                {title}
              </h4>
              <p className="text-gray-300 text-base font-glida">{info}</p>
            </motion.a>
          ))}
        </div>

        {/* QR Codes */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-12">
          {[
            {
              img: whatsappQR,
              alt: "WhatsApp QR Code",
              label: "Chat with us on WhatsApp",
              icon: <MessageCircle className="h-5 w-5 mr-2" />,
            },
            {
              img: instagramQR,
              alt: "Instagram QR Code",
              label: "Follow us on Instagram",
              icon: <Instagram className="h-5 w-5 mr-2" />,
            },
          ].map(({ img, alt, label, icon }, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-white/5 to-transparent border border-[#dfce82]/20
                backdrop-blur-xl p-8 rounded-xl text-center shadow-lg font-glida"
            >
              <div>
                <img
                  src={img}
                  alt={alt}
                  className="w-44 h-44 mx-auto mb-6 rounded-lg shadow-lg"
                />
              </div>
              <p className="text-gray-200 text-lg font-glida flex items-center justify-center">
                {icon} {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;