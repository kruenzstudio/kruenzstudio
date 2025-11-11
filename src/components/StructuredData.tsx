import React from 'react';
import { Helmet } from 'react-helmet-async';

interface StructuredDataProps {
  data: object;
}

const StructuredData: React.FC<StructuredDataProps> = ({ data }) => {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(data)}
      </script>
    </Helmet>
  );
};

// Helper function to generate LocalBusiness structured data
export const generateLocalBusinessData = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://kruenzstudio.com/#organization',
  name: 'Kruenz Studio',
  description: 'Professional photography and 3D design studio offering portrait, event, wedding, product photography, and 3D modeling, animation, and game art services.',
  url: 'https://kruenzstudio.com',
  logo: 'https://kruenzstudio.com/logo.png',
  image: 'https://kruenzstudio.com/logo.png',
  telephone: '+919426665595',
  email: 'kruenzstudio@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Navsari',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    addressLocality: 'Navsari',
    addressRegion: 'Gujarat',
  },
  priceRange: '$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '20:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/kruenz_studio',
    'https://www.linkedin.com/in/your-profile',
    'https://youtube.com/@kruenz_studio',
  ],
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Photography and 3D Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Portrait Photography',
          description: 'Professional portrait photography sessions',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Event Photography',
          description: 'Wedding, birthday, and special event photography',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Product Photography',
          description: 'Professional product and advertising photography',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '3D Modeling',
          description: '3D character modeling and design services',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '3D Animation',
          description: '3D animation and product design services',
        },
      },
    ],
  },
});

// Helper function to generate Organization structured data
export const generateOrganizationData = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://kruenzstudio.com/#organization',
  name: 'Kruenz Studio',
  url: 'https://kruenzstudio.com',
  logo: 'https://kruenzstudio.com/logo.png',
  description: 'Professional photography and 3D design studio',
  founder: {
    '@type': 'Person',
    name: 'Karan Parekh',
    jobTitle: 'Photographer & 3D Artist',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+919426665595',
    contactType: 'Customer Service',
    email: 'kruenzstudio@gmail.com',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi', 'Gujarati'],
  },
  sameAs: [
    'https://www.instagram.com/kruenz_studio',
    'https://www.linkedin.com/in/your-profile',
    'https://youtube.com/@kruenz_studio',
  ],
});

// Helper function to generate WebSite structured data
export const generateWebSiteData = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Kruenz Studio',
  url: 'https://kruenzstudio.com',
  description: 'Professional photography and 3D design services',
  publisher: {
    '@type': 'Organization',
    name: 'Kruenz Studio',
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://kruenzstudio.com/?s={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
});

export default StructuredData;

