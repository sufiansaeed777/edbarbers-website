import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { FaHome, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function NotFound() {
  return (
    <>
      <SEOHead 
        title="Page Not Found | Ed's Barbers Gravesend"
        description="The page you're looking for doesn't exist. Visit Ed's Barbers at 13 King Street, Gravesend DA12 2EB or call 07938 524 219 for appointments."
        keywords="page not found, 404, eds barbers gravesend"
        canonical="https://edstraditionalbarbers.co.uk/404"
        noindex={true}
      />
      
      <section className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
          <h2 className="text-3xl font-semibold mb-6">Page Not Found</h2>
          <p className="text-lg text-gray-300 mb-8">
            Sorry, the page you're looking for doesn't exist. But don't worry, we're still here to give you a great haircut!
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Link to="/" className="flex flex-col items-center p-4 bg-brand-800 rounded-lg hover:bg-brand-700 transition-colors">
              <FaHome className="text-2xl text-accent mb-2" />
              <span>Go Home</span>
            </Link>
            
            <a href="tel:+447938524219" className="flex flex-col items-center p-4 bg-brand-800 rounded-lg hover:bg-brand-700 transition-colors">
              <FaPhone className="text-2xl text-accent mb-2" />
              <span>Call Us</span>
              <span className="text-sm text-gray-400">07938 524 219</span>
            </a>
            
            <Link to="/location" className="flex flex-col items-center p-4 bg-brand-800 rounded-lg hover:bg-brand-700 transition-colors">
              <FaMapMarkerAlt className="text-2xl text-accent mb-2" />
              <span>Find Us</span>
              <span className="text-sm text-gray-400">13 King Street</span>
            </Link>
          </div>
          
          <div className="bg-brand-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">Popular Pages</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/services" className="px-4 py-2 bg-brand-700 rounded hover:bg-brand-600 transition-colors">
                Services & Prices
              </Link>
              <Link to="/gallery" className="px-4 py-2 bg-brand-700 rounded hover:bg-brand-600 transition-colors">
                Gallery
              </Link>
              <Link to="/about" className="px-4 py-2 bg-brand-700 rounded hover:bg-brand-600 transition-colors">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}