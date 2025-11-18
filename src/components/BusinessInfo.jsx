import { FaMapMarkerAlt, FaPhone, FaClock, FaWheelchair, FaParking, FaWalking } from 'react-icons/fa';

export default function BusinessInfo() {
  return (
    <section className="bg-gradient-to-br from-brand-800 to-brand-700 py-12 px-6 my-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Visit Ed's Barbers - Gravesend's Only 7-Day Barber Shop
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Location Card */}
          <div className="bg-brand-900 bg-opacity-50 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <FaMapMarkerAlt className="text-accent text-2xl" />
              <h3 className="text-xl font-semibold">Location</h3>
            </div>
            <p className="font-medium mb-2">13 King Street</p>
            <p>Gravesend, Kent DA12 2EB</p>
            <p className="text-sm text-gray-400 mt-2">
              Near Gravesend Train Station<br />
              Town Centre Location
            </p>
          </div>

          {/* Contact Card */}
          <div className="bg-brand-900 bg-opacity-50 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <FaPhone className="text-accent text-2xl" />
              <h3 className="text-xl font-semibold">Contact</h3>
            </div>
            <p className="font-medium mb-2">
              <a href="tel:+447938524219" className="hover:text-accent">
                07938 524 219
              </a>
            </p>
            <p className="text-sm mb-2">Walk-ins Welcome</p>
            <p className="text-sm text-gray-400">
              No Appointment Needed<br />
              Quick Service Available
            </p>
          </div>

          {/* Hours Card */}
          <div className="bg-brand-900 bg-opacity-50 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <FaClock className="text-accent text-2xl" />
              <h3 className="text-xl font-semibold">Opening Hours</h3>
            </div>
            <div className="space-y-1 text-sm">
              <p><span className="font-medium">Mon-Sat:</span> 9:00 AM - 7:00 PM</p>
              <p><span className="font-medium">Sunday:</span> 10:00 AM - 4:00 PM</p>
              <p className="text-accent font-medium mt-2">Open 7 Days a Week!</p>
            </div>
          </div>
        </div>

        {/* Additional Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="text-center">
            <FaWheelchair className="text-3xl text-accent mx-auto mb-2" />
            <p className="text-sm">Wheelchair<br />Accessible</p>
          </div>
          <div className="text-center">
            <FaParking className="text-3xl text-accent mx-auto mb-2" />
            <p className="text-sm">Free Street<br />Parking</p>
          </div>
          <div className="text-center">
            <FaWalking className="text-3xl text-accent mx-auto mb-2" />
            <p className="text-sm">2 Min Walk<br />From Station</p>
          </div>
          <div className="text-center">
            <div className="text-3xl text-accent mx-auto mb-2">£</div>
            <p className="text-sm">Fair<br />Prices</p>
          </div>
        </div>

        {/* Google Maps CTA */}
        <div className="text-center mt-8">
          <a 
            href="https://www.google.com/maps/place/Ed's+Barbers/@51.4417,0.3708,17z/data=!3m1!4b1!4m6!3m5!1s0x47d8b5e3f9a9a9a9:0x9a9a9a9a9a9a9a9a!8m2!3d51.4417!4d0.3708!16s%2Fg%2F11c5q0_0q0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Get Directions on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}