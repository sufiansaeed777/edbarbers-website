// src/pages/Services.jsx  (Vivus.js variant)
import { services } from "../data/services";
import HairWave from "../components/HairWave";
import VivusIcon from "../components/VivusIcon";
import SEOHead from "../components/SEOHead";

export default function Services() {
  // Create Service schema for all services
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Ed's Barbers Services and Prices",
    "description": "Complete list of men's grooming services and prices at Ed's Barbers in Gravesend, Kent",
    "numberOfItems": services.length,
    "itemListElement": services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.name,
        "provider": {
          "@type": "BarberShop",
          "name": "Ed's Barbers",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "13 King Street",
            "addressLocality": "Gravesend",
            "addressRegion": "Kent",
            "postalCode": "DA12 2EB",
            "addressCountry": "GB"
          }
        },
        "offers": {
          "@type": "Offer",
          "price": service.price.toString(),
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "validFrom": "2024-01-01"
        },
        "serviceType": service.name.includes("Kids") ? "Children's Haircut" : 
                      service.name.includes("Senior") ? "Senior Haircut" :
                      service.name.includes("Fade") ? "Skin Fade" :
                      service.name.includes("Beard") ? "Beard Grooming" :
                      service.name.includes("Shave") ? "Traditional Shave" :
                      service.name.includes("Threading") ? "Threading Service" :
                      service.name.includes("Colour") ? "Hair Coloring" : "Men's Haircut",
        "areaServed": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": 51.4417,
            "longitude": 0.3708
          },
          "geoRadius": "15000"
        }
      }
    }))
  };

  return (
    <>
      <SEOHead 
        title="Barber Services & Prices Gravesend | Ed's Barbers Price List"
        description="Men's haircuts from £13, beard trims £9, hot towel shaves £17. Professional barber services in Gravesend. Open 7 days, walk-ins welcome."
        keywords="barber prices gravesend, skin fade gravesend, hot towel shave gravesend, beard trim gravesend, mens haircut prices kent, barber services gravesend, walk in barber prices"
        canonical="https://edstraditionalbarbers.co.uk/services"
        structuredData={serviceSchema}
      />
      <section className="relative">
      <HairWave height={140} />

      <div className="relative z-10 max-w-3xl mx-auto p-6 md:p-8">
        {/* heading + Vivus SVG draw */}
        <div className="flex items-center justify-center gap-4 mb-2">
          <VivusIcon width={64} height={64} />
          <h1 className="text-3xl font-semibold">Price List</h1>
        </div>
        <p className="text-center mb-6 text-lg">Professional Barber Services in Gravesend</p>

        {/* price table */}
        <div className="overflow-x-auto rounded-xl backdrop-blur-sm bg-white/5 shadow-2xl">
          <table className="min-w-full text-left">
            <tbody>
              {services.map((s, i) => (
                <tr key={s.name} className={i % 2 ? "bg-white/5" : "bg-white/10"}>
                  <td className="px-4 py-3 sm:px-6">{s.name}</td>
                  <td className="px-4 py-3 sm:px-6 text-right font-medium">
                    £{s.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center mt-4 italic text-gray-400">
          *Free hot‑ear singeing &amp; nose wax with every service*
        </p>
      </div>
      </section>
    </>
  );
}
