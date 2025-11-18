// src/components/Gallery.jsx

import React from 'react';
import SEOHead from '../components/SEOHead';

const categories = [
  {
    title: 'Shop',
    pics: [
      "shop-front.jpeg",
      "shop-door.jpeg",
      "logo.jpeg",
      "interior1.jpeg",
      "interior2.jpeg",
    ],
  },
  {
    title: 'Haircuts',
    pics: [
      "ed_photo1.jpg",
      "ed_photo2.jpg",
      "ed_photo3.jpg",
      "ed_photo4.jpg",
      "ed_photo5.jpg",
      "ed_photo6.jpg",
      "ed_photo7.jpg"
    ],
  },
  {
    title: 'Products',
    pics: [
      "beardoil.jpeg",
      "cologne.jpeg",
      "facecream.jpeg",
      "haiewax.jpeg",
      "hairgel.jpeg",
      "hairsoray.jpeg",
      "lemonclogne.jpeg",
      "waxcollection.jpeg",
    ],
  },
];

export default function Gallery() {
  return (
    <>
      <SEOHead 
        title="Haircut Gallery | Ed's Barbers Gravesend | Men's Hairstyle Photos"
        description="Haircut gallery - skin fades, beard trims & classic cuts at Ed's Barbers Gravesend. See our work on King Street. Est. 2014."
        keywords="barber gallery gravesend, haircut photos gravesend, skin fade examples, beard trim styles, mens haircut gallery, barber portfolio gravesend, before after haircuts, modern barbershop gravesend"
        canonical="https://edstraditionalbarbers.co.uk/gallery"
      />
      <section className="max-w-6xl mx-auto p-6 md:p-8 space-y-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Ed's Barbers Gallery - Gravesend</h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Browse our portfolio of professional men's haircuts, from classic styles to modern skin fades. 
          See why we're Gravesend's most trusted barber shop with 18+ years of experience.
        </p>
      </div>

      {categories.map(({ title, pics }) => (
        <div key={title}>
          <h2 className="text-2xl font-bold mb-4 text-center text-accent">
            {title === 'Haircuts' ? 'Men\'s Haircut Examples' : title === 'Shop' ? 'Our Barber Shop in Gravesend' : 'Professional Grooming Products'}
          </h2>
          {title === 'Haircuts' && (
            <p className="text-center text-gray-400 mb-4">
              Real customer transformations - Skin fades, beard trims, and traditional cuts
            </p>
          )}
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {pics.map((src) => (
              <img
                key={src}
                src={`/images/${src}`}
                alt={`${title === 'Haircuts' ? `${src.replace('.jpg', '').replace('ed_photo', 'Men\'s haircut example ')} at Ed's Barbers Gravesend` : title === 'Shop' ? `Ed's Barbers ${src.replace('.jpeg', '').replace('-', ' ')} in Gravesend` : `Premium ${src.replace('.jpeg', '').replace('wax', ' wax').replace('oil', ' oil').replace('cream', ' cream')} available at Ed's Barbers`}`}
                className="w-full rounded-lg transition-transform hover:scale-105 shadow-lg break-inside-avoid"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      ))}
      
      {/* SEO Content Section */}
      <div className="bg-brand-800 rounded-lg p-8 mt-12">
        <h2 className="text-2xl font-bold mb-4">Visit Ed's Barbers for Your Next Haircut</h2>
        <p className="mb-4">
          Our gallery showcases the quality and variety of men's haircuts we provide at Ed's Barbers in Gravesend. 
          From precise skin fades to classic gentleman's cuts, our experienced barbers deliver exceptional results every time.
        </p>
        <p className="mb-4">
          Located at <strong>13 King Street, Gravesend DA12 2EB</strong>, we're open 7 days a week. 
          Walk-ins are always welcome, or you can <a href="https://www.fresha.com/lvp/eds-barbers-king-street-ov003P" 
          target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">book online via Fresha</a>.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <a href="/services" className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center">
            View Prices
          </a>
          <a href="tel:+447938524219" className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center">
            Call: 07938 524 219
          </a>
        </div>
      </div>
      </section>
    </>
  );
}
