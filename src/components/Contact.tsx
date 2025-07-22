import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import whatsappQR from '../whatsapp-qr.png';
import instagramQR from '../instagram-qr.png';

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-[#1c1e22] to-[#23262b] w-full"
    >
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Contact Us
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Get in touch for photography sessions, 3D services, or collaborations. Let’s bring your ideas to life.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {[
            {
              icon: <Phone className="text-sky-400 h-8 w-8 mb-4" />,
              title: 'Call Us',
              info: '+985 123 7856',
            },
            {
              icon: <Mail className="text-sky-400 h-8 w-8 mb-4" />,
              title: 'Email',
              info: 'website.kerri@gmail.com',
            },
            {
              icon: <MapPin className="text-sky-400 h-8 w-8 mb-4" />,
              title: 'Office',
              info: '202, Grasselli Street, Conway',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 flex flex-col items-center text-center shadow-md hover:shadow-sky-500/10 transition-transform hover:scale-[1.03]"
            >
              {item.icon}
              <h4 className="text-xl font-semibold text-white">{item.title}</h4>
              <p className="text-gray-400 text-sm mt-2">{item.info}</p>
            </div>
          ))}
        </div>

        {/* QR Code Section - Compact */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12">
          {[
            {
              img: whatsappQR,
              alt: 'WhatsApp QR',
              label: 'WhatsApp Contact',
            },
            {
              img: instagramQR,
              alt: 'Instagram QR',
              label: 'Follow on Instagram',
            },
          ].map((qr, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-lg p-5 rounded-2xl shadow-md hover:shadow-sky-500/10 transition-transform hover:scale-[1.03] text-center"
            >
              <img
                src={qr.img}
                alt={qr.alt}
                className="w-36 h-36 sm:w-40 sm:h-40 mx-auto mb-3 rounded-xl shadow-md"
              />
              <p className="text-white text-lg font-medium">{qr.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
