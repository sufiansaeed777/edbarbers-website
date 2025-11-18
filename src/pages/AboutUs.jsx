// src/pages/AboutUs.jsx

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaStar,
  FaCertificate,
  FaShieldAlt,
  FaUsers,
  FaHistory,
} from "react-icons/fa";
import SEOHead from "../components/SEOHead";

const vibePics = ["ed1.jpg", "ed2.jpg", "ed3.jpg", "ed4.jpg", "ed5.jpg"];

const features = [
  { Icon: FaCalendarAlt, title: "Established 2014" },
  { Icon: FaStar,        title: "Excellent Service" },
  { Icon: FaCertificate, title: "Professional & Qualified" },
  { Icon: FaShieldAlt,   title: "Hygiene First" },
  { Icon: FaUsers,       title: "Friendly & Welcoming" },
  { Icon: FaHistory,     title: "18+ Years Experience" },
];

export default function AboutUs() {
  const [idx, setIdx] = useState(0);

  // cycle every 4s
  useEffect(() => {
    const id = setInterval(
      () => setIdx((i) => (i + 1) % vibePics.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <SEOHead 
        title="About Ed's Barbers Gravesend | Master Barber with 18+ Years Experience"
        description="Ed's Barbers since 2014. Master barber with 18+ years experience. Traditional & modern haircuts on King Street Gravesend. Open 7 days."
        keywords="about eds barbers gravesend, master barber gravesend, experienced barber kent, traditional barber shop gravesend, qualified barber gravesend, established 2014, professional barber gravesend, king street barber"
        canonical="https://edstraditionalbarbers.co.uk/about"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "mainEntity": {
            "@type": "BarberShop",
            "name": "Ed's Barbers",
            "founder": {
              "@type": "Person",
              "name": "Ed",
              "jobTitle": "Master Barber & Owner",
              "knowsAbout": "Traditional barbering, Modern haircuts, Beard grooming"
            },
            "foundingDate": "2014",
            "slogan": "Look Sharp. Feel Great."
          }
        }}
      />
      {/* HERO SLIDESHOW */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <AnimatePresence>
          <motion.img
            key={vibePics[idx]}
            src={`/images/${vibePics[idx]}`}
            loading="lazy"
            alt={`Ed's Barbers interior photo ${idx + 1} - Professional barber shop in Gravesend`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* overlay text */}
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            About Ed's Barbers Gravesend
          </h1>
          <p className="text-lg md:text-xl max-w-3xl text-gray-100">
            Established in 2014, Ed's Barbers is Gravesend's premier men's grooming destination. 
            With over 18 years of master barbering experience, Ed and his team combine traditional 
            barbering techniques with modern styles to deliver exceptional results every time.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-4xl mx-auto p-6 md:p-8 space-y-12">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-white">
            Why Choose Ed's Barbers in Gravesend?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ Icon, title }) => (
              <div
                key={title}
                className="flex flex-col items-center bg-brand-800 rounded-lg p-6 shadow-md transition hover:bg-brand-700"
              >
                <Icon className="text-4xl text-accent mb-3" />
                <span className="text-white font-medium text-center">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Additional SEO Content */}
        <div className="mt-12 bg-brand-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Your Local Master Barber in Gravesend</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              <strong className="text-white">Ed's Barbers</strong> has been a cornerstone of men's grooming in 
              Gravesend since 2014. Located at <strong className="text-white">13 King Street, Gravesend DA12 2EB</strong>, 
              our barbershop has built a reputation for excellence through consistent quality and outstanding customer service.
            </p>
            <p>
              What sets us apart? We're the <strong className="text-white">only barber shop in Gravesend open 7 days a week</strong>, 
              including Sundays. Our team of qualified barbers specialises in everything from classic gentleman's cuts 
              to modern skin fades, beard trims, and traditional hot towel shaves.
            </p>
            <h3 className="text-xl font-bold text-white mt-6 mb-3">Our Commitment to Excellence</h3>
            <ul className="space-y-2">
              <li>✂️ <strong>Professional Standards:</strong> NVQ qualified barbers with continuous training</li>
              <li>✂️ <strong>Hygiene First:</strong> Sanitised tools and clean environment</li>
              <li>✂️ <strong>Fair Pricing:</strong> Quality service at honest prices (from £13)</li>
              <li>✂️ <strong>Convenient Location:</strong> 2 minutes from Gravesend train station</li>
              <li>✂️ <strong>Walk-in Service:</strong> No appointment needed</li>
            </ul>
            <p className="mt-6">
              Whether you're from Gravesend, Northfleet, Chalk, or surrounding areas, you'll find a warm 
              welcome and exceptional service at Ed's Barbers. Join the hundreds of satisfied customers who 
              trust us with their grooming needs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href="/gallery" className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center">
              View Our Work
            </a>
            <a href="https://www.google.com/search?q=eds+barbers+gravesend+reviews" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center">
              Read Our Reviews
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
