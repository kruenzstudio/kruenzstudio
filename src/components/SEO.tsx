import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({
  title = 'Kruenz Studio - Professional Photography & 3D Services',
  description = 'Kruenz Studio offers professional photography services including portrait shoots, event photography, product advertising, and 3D design services. Specializing in wedding, festival, kids, and creative photography. Expert 3D modeling, character design, and animation services.',
  keywords = 'photography studio, professional photographer, portrait photography, event photography, wedding photography, product photography, 3D modeling, 3D animation, character modeling, game art, Mumbai photographer, photography services, 3D design, product design animation',
  image = 'https://kruenzstudio.com/logo.png',
  url = 'https://kruenzstudio.com',
  type = 'website',
  structuredData,
}) => {
  const fullTitle = title.includes('Kruenz Studio') ? title : `${title} | Kruenz Studio`;
  const fullUrl = url.startsWith('http') ? url : `https://kruenzstudio.com${url}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Kruenz Studio" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;

