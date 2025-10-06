// src/data/servicesData.ts

// Photo imports
import sr1 from '../assets/sr1.jpg';
import sr2 from '../assets/sr2.jpg';
import sr3 from '../assets/sr3.jpg';
import sr4 from '../assets/sr4.jpg';
import sr5 from '../assets/sr5.jpg';
import sr6 from '../assets/sr6.jpg';
import sr7 from '../assets/sr7.jpg';
import sr8 from '../assets/sr8.jpg';
import sr9 from '../assets/sr9.jpg';
import sr10 from '../assets/sr10.jpg';
import sr11 from '../assets/sr11.jpg';

// 3d imports
import dr1 from '../assets/dr1.jpg';  
import dr2 from '../assets/dr2.jpg';
import dr3 from '../assets/dr3.jpg';
import dr4 from '../assets/dr4.jpg';
import dr5 from '../assets/dr5.jpg';

// ---- Type Definitions ---- //
export type ServiceCategory = 'Photo Studio' | '3D Studio';

export interface ServiceItem {
  title: string;
  img: string;
  description?: string;
  featured?: boolean;
}

export type ServicesData = Record<ServiceCategory, ServiceItem[]>;

// ---- Main Data ---- //
export const services: ServicesData = {
  'Photo Studio': [
    {
      title: 'Portrait Shoot',
      img: sr1,
      description: 'Professional portrait photography sessions',
      featured: true,
    },
    {
      title: 'Event Shoot',
      img: sr2,
      description: 'Capture your special events beautifully',
    },
    {
      title: 'Festival Shoot',
      img: sr3,
      description: 'Vibrant festival and cultural event photography',
    },
    {
      title: 'Kids Photography',
      img: sr4,
      description: 'Adorable and natural photos of children',
    },
    {
      title: 'Creative & Fantasy Photography',
      img: sr5,
      description: 'Creative themed photo sessions',
    },
    {
      title: 'Prewedding & maternity Shoot',
      img: sr6,
      description: 'Romantic pre-wedding photography',
      featured: true,
    },
    {
      title: 'Product & Advertising Shoot',
      img: sr7,
      description: 'Professional product photography for online stores',
    },
    {
      title: 'Outdoor Shoot',
      img: sr8,
      description: 'Natural light outdoor photography sessions',
    },
    {
      title: 'Pets Photography',
      img: sr9,
      description: 'Capture your furry friends in their best moments',
    },
    {
      title: 'Reel Shoot',
      img: sr10,
      description: 'Capture your furry friends in their best moments',
    },
    {
      title: 'BTS & Breakdown',
      img: sr11,
      description: 'High-quality images for your e-commerce needs',
    }
    
  ],
  '3D Studio': [
    {
      title: '3D Design for Animation',
      img: dr1,
      description: 'High-quality 3D animation services',
    },
    {
      title: 'Character Modeling',
      img: dr2,
      description: 'Custom 3D character design and modeling',
      featured: true,
    },
    {
      title: 'Product Design & Animation',
      img: dr3,
      description: 'Photorealistic product renders for marketing',
    },
    {
      title: 'Game Art',
      img: dr4,
      description: '3D models and assets for game development',
    },
    {
      title: '3D Modelling for 3D Printing',
      img: dr5,
      description: 'Optimized models ready for 3D printing',
    },
    {
      title: 'Architectural Renders',
      img: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      description: 'Stunning architectural visualizations',
      featured: true,
    },
  ],
};

// ---- Helper Functions ---- //
export const getServicesByCategory = (category: ServiceCategory): ServiceItem[] =>
  services[category];

export const getFeaturedServices = (): ServiceItem[] =>
  Object.values(services).flat().filter((service) => service.featured);

export const getAllServices = (): ServiceItem[] =>
  Object.values(services).flat();

export const findServiceByTitle = (title: string): ServiceItem | undefined =>
  getAllServices().find(
    (service) => service.title.toLowerCase() === title.toLowerCase()
  );
