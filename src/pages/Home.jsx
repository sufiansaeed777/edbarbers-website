// src/pages/Home.jsx (or wherever your Home component lives)

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Scissors from "../components/Scissors";
import SEOHead from "../components/SEOHead";
import FAQ from "../components/FAQ";
import AreaServed from "../components/AreaServed";
import Testimonials from "../components/Testimonials";
import GoogleReviews from "../components/GoogleReviews";
import FreshaReviews from "../components/FreshaReviews";
import ReviewPlatforms from "../components/ReviewPlatforms";
import BusinessInfo from "../components/BusinessInfo";
import OptimizedImage from "../components/OptimizedImage";

const heroPics = [
  "/images/shop-front.jpeg",
  "/images/shop-door.jpeg",
  "/images/interior1.jpeg"
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i === heroPics.length - 1 ? 0 : i + 1)),
      5000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <SEOHead 
        title="Ed's Barbers Gravesend | Professional Men's Haircuts & Beard Trims | Open 7 Days"
        description="Ed's Barbers Gravesend - Open 7 days on King Street. Professional haircuts, skin fades & beard trims. Walk-ins welcome. Call 07938 524 219"
        keywords="barbers gravesend, barber shop gravesend kent, mens haircuts gravesend, barbers near me gravesend, skin fade gravesend, beard trim gravesend, walk in barber gravesend, barbers open sunday gravesend, king street barbers, gravesend town centre barber, DA11 barber, DA12 barber"
        canonical="https://edstraditionalbarbers.co.uk/"
        includeReviews={true}
      />
      {/* ---------- HERO ---------- */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <AnimatePresence>
          <motion.div
            key={heroPics[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full"
          >
            <OptimizedImage
              src={heroPics[index]}
              alt={`Ed's Barbers Gravesend - ${index === 0 ? 'Shop front on King Street' : index === 1 ? 'Entrance door' : 'Modern interior'}`}
              className="w-full h-full object-cover brightness-75"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* copy + scissors */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold">
            Look&nbsp;Sharp.&nbsp;Feel&nbsp;Great.
          </h1>
          <p className="mt-4 text-base sm:text-lg max-w-xl">
            Professional Barbers in Gravesend | Open 7 Days a Week
            Expert Men's Haircuts, Skin Fades & Hot Towel Shaves
          </p>
          <Scissors className="mt-6" />
        </div>
      </section>

      {/* ---------- OWNER PHOTO ---------- */}
      <section className="max-w-3xl mx-auto py-8 text-center">
        <OptimizedImage
          src="/images/ed_ownerr.jpeg"
          alt="Ed, owner and master barber at Ed's Barbers Gravesend"
          className="w-48 h-48 md:w-56 md:h-56 rounded-full mx-auto object-cover shadow-lg"
          priority={false}
        />
      </section>

      {/* ---------- LOCATION INFO ---------- */}
      <section className="max-w-4xl mx-auto px-6 py-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Professional Barbers in Gravesend Town Centre</h2>
        <p className="text-base md:text-lg mb-6 max-w-3xl mx-auto">
          <strong>Ed's Barbers</strong> is located at <strong>13 King Street, Gravesend, Kent DA12 2EB</strong> - 
          just a 2-minute walk from Gravesend train station. We're the only barber shop in Gravesend 
          <strong> open 7 days a week including Sundays</strong>. No appointment needed - walk-ins always welcome!
        </p>
        <p className="text-base md:text-lg mb-6">
          Established in 2014, we specialise in <strong>men's haircuts</strong>, <strong>skin fades</strong>, 
          <strong>beard trims</strong>, and traditional <strong>hot towel shaves</strong>. Our experienced 
          barbers serve customers from Gravesend (DA11), Northfleet (DA11), Chalk (DA12), 
          Istead Rise (DA13), and all surrounding Kent areas.
        </p>
        <p className="text-sm text-gray-300">
          Popular searches: barbers near me | barber shops in gravesend | mens haircuts gravesend | 
          walk in barbers gravesend | barbers open sunday | skin fade gravesend
        </p>
      </section>

      {/* ---------- BUSINESS INFO ---------- */}
      <BusinessInfo />

      {/* ---------- AREAS SERVED ---------- */}
      <AreaServed />

      {/* ---------- GOOGLE REVIEWS ---------- */}
      <GoogleReviews />

      {/* ---------- FRESHA REVIEWS ---------- */}
      <FreshaReviews />

      {/* ---------- REVIEW PLATFORMS ---------- */}
      <ReviewPlatforms />

      {/* ---------- TESTIMONIALS ---------- */}
      <Testimonials />

      {/* ---------- FAQ ---------- */}
      <FAQ />
    </>
  );
}

function InfoCard({ title, children }) {
  return (
    <div className="bg-brand-800 rounded-lg p-6 shadow-md">
      <h3 className="text-accent text-xl font-semibold mb-2">{title}</h3>
      <p>{children}</p>
    </div>
  );
}