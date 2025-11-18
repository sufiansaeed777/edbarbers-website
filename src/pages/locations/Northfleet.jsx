import SEOHead from "../../components/SEOHead";
import { Link } from "react-router-dom";
import { FaClock, FaPhone, FaMapMarkerAlt, FaCar } from 'react-icons/fa';

export default function Northfleet() {
  return (
    <>
      <SEOHead 
        title="Barbers in Northfleet | Ed's Barbers Gravesend | Walk-in Haircuts"
        description="Barbers near Northfleet - Ed's Barbers, 5 mins away in Gravesend. Open 7 days. Haircuts, skin fades & beard trims. 07938 524 219"
        keywords="barbers northfleet, northfleet barbers, mens haircuts northfleet, barber shop northfleet, walk in barbers northfleet, northfleet hair salon men"
        canonical="https://edstraditionalbarbers.co.uk/locations/northfleet"
      />
      
      <section className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Barbers Near Northfleet - Ed's Barbers Gravesend
        </h1>
        
        <div className="bg-brand-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-accent">Why Northfleet Residents Choose Ed's Barbers</h2>
          <ul className="space-y-2">
            <li>✂️ Only 5-minute drive from Northfleet town centre</li>
            <li>✂️ Free parking available on King Street and nearby</li>
            <li>✂️ Open 7 days a week including Sundays</li>
            <li>✂️ No appointment needed - walk-ins welcome</li>
            <li>✂️ Expert barbers with 18+ years experience</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-brand-800 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <FaCar className="text-accent" />
              Getting Here from Northfleet
            </h3>
            <p className="mb-3">
              Ed's Barbers is conveniently located at <strong>13 King Street, Gravesend DA12 2EB</strong>, 
              just a short journey from Northfleet.
            </p>
            <ul className="text-sm space-y-1">
              <li>• <strong>By Car:</strong> 5 minutes via A226</li>
              <li>• <strong>By Bus:</strong> Routes 306, 490 stop nearby</li>
              <li>• <strong>Walking:</strong> 20-minute walk through town</li>
            </ul>
          </div>

          <div className="bg-brand-800 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <FaClock className="text-accent" />
              Opening Hours
            </h3>
            <div className="space-y-1">
              <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
              <p>Sunday: 10:00 AM - 4:00 PM</p>
            </div>
            <div className="mt-4">
              <a 
                href="tel:+447938524219" 
                className="flex items-center gap-2 text-accent hover:underline"
              >
                <FaPhone /> 07938 524 219
              </a>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Popular Services for Northfleet Customers</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Men's Haircuts</h4>
              <p className="text-sm">From £15 - Traditional cuts to modern styles</p>
            </div>
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Skin Fades</h4>
              <p className="text-sm">From £18 - Expert fade techniques</p>
            </div>
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Beard Trim & Shape</h4>
              <p className="text-sm">From £9 - Professional beard grooming</p>
            </div>
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Hot Towel Shave</h4>
              <p className="text-sm">£17 - Traditional wet shave experience</p>
            </div>
          </div>
        </div>

        <div className="bg-accent bg-opacity-10 border-2 border-accent rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold mb-3">Special Offer for Northfleet Residents</h3>
          <p className="mb-4">
            First-time customers from Northfleet get a FREE hot towel treatment with any haircut!
            Just mention you're from Northfleet when you arrive.
          </p>
          <Link 
            to="/services" 
            className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View All Services & Prices
          </Link>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-bold mb-4">Visit Ed's Barbers Today</h3>
          <p className="mb-6">
            Join hundreds of satisfied customers from Northfleet who trust Ed's Barbers 
            for their grooming needs. No appointment necessary - just walk in!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/location" 
              className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Get Directions
            </Link>
            <a 
              href="tel:+447938524219" 
              className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}