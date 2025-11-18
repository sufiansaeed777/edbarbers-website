import { Helmet } from 'react-helmet-async';

export default function SEOHead({ 
  title = "Ed's Barbers | Traditional & Modern Men's Haircuts in Gravesend, Kent",
  description = "Ed's Barbers Gravesend - Open 7 days. Walk-in haircuts, skin fades, beard trims & hot towel shaves. King Street location. Call 07938 524 219",
  keywords = "barber Gravesend, barbers Gravesend Kent, mens haircuts Gravesend, beard trim Gravesend, hot towel shave Gravesend, Ed's Barbers, traditional barber Kent, walk-in barber Gravesend, barber Northfleet, barber Chalk, barber Istead Rise, 7 day barber Gravesend, best barber Gravesend",
  ogImage = "/images/shop-front.jpeg",
  canonical,
  structuredData,
  noindex = false,
  ogType = "website",
  includeReviews = false // Only include reviews on homepage
}) {
  // Base schema without reviews
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    "name": "Ed's Barbers",
    "description": "Professional barber shop in Gravesend town centre, Kent. Open 7 days a week including Sundays. Walk-in barbers offering men's haircuts, skin fades, beard trims, and hot towel shaves. Located on King Street near Gravesend train station. Serving Gravesend, Northfleet, Chalk, and Istead Rise since 2014.",
    "image": "https://edstraditionalbarbers.co.uk/images/shop-front.jpeg",
    "telephone": "+447938524219",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "13 King Street",
      "addressLocality": "Gravesend",
      "addressRegion": "Kent",
      "postalCode": "DA12 2EB",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.4417,
      "longitude": 0.3708
    },
    "openingHours": [
      "Mo-Sa 09:00-19:00",
      "Su 10:00-16:00"
    ],
    "priceRange": "££",
    "acceptsReservations": false,
    "paymentAccepted": ["Cash", "Credit Card", "Debit Card"],
    "currenciesAccepted": "GBP",
    "amenityFeature": [
      {"@type": "LocationFeatureSpecification", "name": "Wheelchair accessible"},
      {"@type": "LocationFeatureSpecification", "name": "Free parking nearby"},
      {"@type": "LocationFeatureSpecification", "name": "Walk-ins welcome"}
    ],
    "founder": {
      "@type": "Person",
      "name": "Ed",
      "jobTitle": "Master Barber",
      "description": "18+ years experience in traditional and modern barbering"
    },
    "sameAs": [
      "https://www.instagram.com/edsbarbers",
      "https://www.facebook.com/edsbarbers"
    ],
    "hasMap": "https://maps.google.com/maps?q=13%20King%20Street%20Gravesend%20DA12%202EB",
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 51.4417,
        "longitude": 0.3708
      },
      "geoRadius": "15000"
    },
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Men's Haircut",
          "description": "Professional men's haircuts including scissor cuts and clipper cuts",
          "provider": {"@type": "BarberShop", "name": "Ed's Barbers"}
        },
        "price": "15.00",
        "priceCurrency": "GBP"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Skin Fade",
          "description": "Modern skin fade haircuts with precision blending",
          "provider": {"@type": "BarberShop", "name": "Ed's Barbers"}
        },
        "price": "18.00",
        "priceCurrency": "GBP"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Beard Trim",
          "description": "Professional beard trimming, shaping and styling",
          "provider": {"@type": "BarberShop", "name": "Ed's Barbers"}
        },
        "price": "9.00",
        "priceCurrency": "GBP"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Hot Towel Shave",
          "description": "Traditional hot towel wet shave with cut throat razor",
          "provider": {"@type": "BarberShop", "name": "Ed's Barbers"}
        },
        "price": "17.00",
        "priceCurrency": "GBP"
      }
    ],
    "potentialAction": {
      "@type": "ReserveAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://edstraditionalbarbers.co.uk/location",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      },
      "result": {
        "@type": "Reservation",
        "name": "Walk-in Service"
      }
    }
  };

  // Add reviews and ratings only if includeReviews is true (homepage only)
  const defaultStructuredData = includeReviews ? {
    ...baseSchema,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "127",
      "reviewCount": "112"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Jamie T"
        },
        "datePublished": "2024-12-15",
        "reviewBody": "Best barber in Gravesend! Ed always does a perfect skin fade. Friendly service and great prices."
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Mark S"
        },
        "datePublished": "2024-12-10",
        "reviewBody": "Been coming here for years. Traditional hot towel shave is excellent. Highly recommend!"
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "David R"
        },
        "datePublished": "2024-12-05",
        "reviewBody": "Great atmosphere, skilled barbers, and open 7 days a week. Can't ask for more!"
      }
    ]
  } : baseSchema;

  // Ensure absolute URLs for images and canonical
  const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `https://edstraditionalbarbers.co.uk${ogImage}`;
  const absoluteCanonical = canonical || 'https://edstraditionalbarbers.co.uk';
  
  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Ed's Barbers" />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      
      {/* Language and Region */}
      <html lang="en-GB" />
      <link rel="alternate" hrefLang="en-GB" href={absoluteCanonical} />
      <link rel="alternate" hrefLang="x-default" href={absoluteCanonical} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={absoluteCanonical} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={absoluteCanonical} />
      <meta property="og:image" content={absoluteOgImage} />
      <meta property="og:image:secure_url" content={absoluteOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Ed's Barbers - Professional barber shop on King Street, Gravesend" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:site_name" content="Ed's Barbers" />
      <meta property="article:author" content="Ed's Barbers" />
      <meta property="article:publisher" content="https://www.facebook.com/edsbarbers" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@edsbarbers" />
      <meta name="twitter:creator" content="@edsbarbers" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteOgImage} />
      <meta name="twitter:image:alt" content="Ed's Barbers - Professional barber shop on King Street, Gravesend" />
      
      {/* Local Business */}
      <meta name="geo.region" content="GB-KEN" />
      <meta name="geo.placename" content="Gravesend" />
      <meta name="geo.position" content="51.4417;0.3708" />
      <meta name="ICBM" content="51.4417, 0.3708" />
      
      {/* Performance hints */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.google.com" />
      <link rel="dns-prefetch" href="https://maps.google.com" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>
    </Helmet>
  );
}