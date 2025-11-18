import SEOHead from "../../components/SEOHead";
import { Link } from "react-router-dom";
import { FaClock, FaPhone, FaMapMarkerAlt, FaCar } from 'react-icons/fa';

export default function Chalk() {
  return (
    <>
      <SEOHead 
        title="Barbers in Chalk, Gravesend | Ed's Barbers | Professional Haircuts"
        description="Barbers near Chalk - Ed's Barbers Gravesend town centre. Open 7 days. Professional haircuts & beard trims. Call 07938 524 219"
        keywords="barbers chalk gravesend, chalk barbers, mens haircuts chalk, barber shop chalk kent, walk in barbers chalk, chalk village barber"
        canonical="https://edstraditionalbarbers.co.uk/locations/chalk"
      />
      
      <section className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Barbers Near Chalk Village - Ed's Barbers Gravesend
        </h1>
        
        <div className="bg-brand-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-accent">Your Local Barber Shop for Chalk Residents</h2>
          <ul className="space-y-2">
            <li>✂️ Just 7 minutes from Chalk village</li>
            <li>✂️ Easy access via A226 London Road</li>
            <li>✂️ Open every day including Sundays</li>
            <li>✂️ Walk-in service - no booking required</li>
            <li>✂️ Traditional & modern haircut styles</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-brand-800 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <FaCar className="text-accent" />
              Directions from Chalk
            </h3>
            <p className="mb-3">
              Located at <strong>13 King Street, Gravesend DA12 2EB</strong> - 
              in the heart of Gravesend town centre.
            </p>
            <ul className="text-sm space-y-1">
              <li>• <strong>By Car:</strong> 7 mins via London Road/A226</li>
              <li>• <strong>By Bus:</strong> Route 306 from Chalk Church</li>
              <li>• <strong>Parking:</strong> Free street parking nearby</li>
            </ul>
          </div>

          <div className="bg-brand-800 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <FaClock className="text-accent" />
              Opening Times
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
          <h2 className="text-2xl font-bold mb-4">Services Popular with Chalk Customers</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Gents Hair Cut</h4>
              <p className="text-sm">£15 - Classic scissor cut with styling</p>
            </div>
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Wash & Cut</h4>
              <p className="text-sm">£20 - Includes hair wash and cut</p>
            </div>
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Senior Cuts</h4>
              <p className="text-sm">£13 - Special rate for over 65s</p>
            </div>
            <div className="bg-brand-700 p-4 rounded">
              <h4 className="font-semibold mb-2">Kids Cuts</h4>
              <p className="text-sm">£14 - Children under 10 years</p>
            </div>
          </div>
        </div>

        <div className="bg-brand-700 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold mb-3">What Chalk Residents Say</h3>
          <div className="space-y-4">
            <blockquote className="italic">
              "Worth the short drive from Chalk. Ed's team are professional and friendly. 
              The only barbers I trust with my hair!" 
              <span className="block text-sm mt-2 text-gray-400">- Regular from Chalk</span>
            </blockquote>
            <blockquote className="italic">
              "Been coming here from Chalk for 3 years. Always get a great cut and the 
              Sunday opening hours are really convenient."
              <span className="block text-sm mt-2 text-gray-400">- Chalk Village Customer</span>
            </blockquote>
          </div>
        </div>

        <div className="bg-accent bg-opacity-10 border-2 border-accent rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold mb-3">Why Travel from Chalk to Ed's Barbers?</h3>
          <ul className="space-y-2 mb-4">
            <li>✓ Open 7 days a week (including Sundays)</li>
            <li>✓ No appointment needed</li>
            <li>✓ Experienced barbers (18+ years)</li>
            <li>✓ Fair prices with no hidden costs</li>
            <li>✓ Clean, modern shop environment</li>
          </ul>
          <Link 
            to="/gallery" 
            className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View Our Work
          </Link>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-bold mb-4">Visit Us Today</h3>
          <p className="mb-6">
            Join your neighbors from Chalk who make Ed's Barbers their regular barber shop. 
            Walk-ins always welcome!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/location" 
              className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              View Map & Directions
            </Link>
            <a 
              href="https://www.fresha.com/lvp/eds-barbers-king-street-ov003P"
              target="_blank"
              rel="noopener noreferrer" 
              className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Book on Fresha
            </a>
          </div>
        </div>
      </section>
    </>
  );
}