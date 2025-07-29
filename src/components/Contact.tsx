import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import whatsappQR from '../whatsapp-qr.png';
import instagramQR from '../instagram-qr.png';

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-[#1c1e22] to-[#23262b] w-full text-white font-['Playfair_Display']"
    >
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Let's Connect
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? Reach out to us through any of the options below — we're excited to collaborate with you.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
          {[
            {
              icon: <Phone className="text-sky-400 h-8 w-8 mb-4" />,
              title: 'Call Us',
              info: '+919426665595',
              link: 'tel:+9851237856',
            },
            {
              icon: <Mail className="text-sky-400 h-8 w-8 mb-4" />,
              title: 'Email Us',
              info: 'kruenzstudio@gmail.com',
              link: 'mailto:website.kerri@gmail.com',
            },
            {
              icon: <MapPin className="text-sky-400 h-8 w-8 mb-4" />,
              title: 'Visit Office',
              info: 'Navsari',
              link: 'https://maps.google.com?q=202, Grasselli Street, Conway',
            },
          ].map(({ icon, title, info, link }, idx) => (
            <a
              key={idx}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:scale-[1.03] shadow-lg hover:shadow-sky-600/10"
            >
              {icon}
              <h4 className="text-xl font-semibold mt-2">{title}</h4>
              <p className="text-gray-400 text-sm mt-2">{info}</p>
            </a>
          ))}
        </div>

        {/* QR Codes */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
          {[
            {
              img: whatsappQR,
              alt: 'WhatsApp QR Code',
              label: 'Chat with us on WhatsApp',
            },
            {
              img: instagramQR,
              alt: 'Instagram QR Code',
              label: 'Follow us on Instagram',
            },
          ].map(({ img, alt, label }, idx) => (
            <div
              key={idx}
              className="bg-white/5 hover:bg-white/10 backdrop-blur-xl p-6 rounded-2xl text-center transition-all duration-300 hover:scale-[1.03] shadow-lg hover:shadow-sky-600/10"
            >
              <img
                src={img}
                alt={alt}
                className="w-36 h-36 sm:w-40 sm:h-40 mx-auto mb-4 rounded-xl shadow-md"
              />
              <p className="text-white text-lg font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Add the font import in a style tag */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
        `}
      </style>
    </section>
  );
};

export default Contact;