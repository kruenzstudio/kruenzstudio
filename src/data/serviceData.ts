// src/data/servicesData.ts

// Local imports
import sr1 from '../assets/sr1.jpg';
import sr2 from '../assets/sr2.jpg';
import sr3 from '../assets/sr3.jpg';
import sr4 from '../assets/sr4.jpg';
import sr5 from '../assets/sr5.jpg';
import sr6 from '../assets/sr6.jpg';
import sr7 from '../assets/sr7.jpg';
import sr8 from '../assets/sr8.jpg';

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
      img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
      description: 'Capture your furry friends in their best moments',
    },
    {
      title: 'Reel Shoot',
      img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
      description: 'Capture your furry friends in their best moments',
    },
    {
      title: 'BTS & Breakdown',
      img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
      description: 'High-quality images for your e-commerce needs',
    }
    
  ],
  '3D Studio': [
    {
      title: '3D Design for Animation',
      img: 'https://images.pexels.com/photos/1181248/pexels-photo-1181248.jpeg',
      description: 'High-quality 3D animation services',
    },
    {
      title: 'Hard surface modeling',
      img: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg',
      description: 'Precision modeling of mechanical and architectural objects',
    },
    {
      title: 'Character Modeling',
      img: 'https://images.pexels.com/photos/1181280/pexels-photo-1181280.jpeg',
      description: 'Custom 3D character design and modeling',
      featured: true,
    },
    {
      title: 'Product Visualization',
      img: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
      description: 'Photorealistic product renders for marketing',
    },
    {
      title: 'Game Art',
      img: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      description: '3D models and assets for game development',
    },
    {
      title: '3D Modelling for 3D Printing',
      img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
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
