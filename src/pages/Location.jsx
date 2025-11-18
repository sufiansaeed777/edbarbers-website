/* ---------- Location.jsx ---------- */
import SEOHead from '../components/SEOHead';

export default function Location() {
    return (
      <>
        <SEOHead 
          title="Ed's Barbers Location Gravesend | Find Us on King Street"
          description="Ed's Barbers, 13 King Street, Gravesend DA12 2EB. Free parking, near train station. Open 7 days. Directions & map available."
          keywords="eds barbers location, king street barber gravesend, barber near me gravesend, directions to eds barbers, gravesend town centre barber, DA12 2EB, parking gravesend"
          canonical="https://edstraditionalbarbers.co.uk/location"
        />
        <section className="max-w-4xl mx-auto p-6 md:p-8">
        <h1 className="text-3xl font-semibold mb-4 text-center">Find Ed's Barbers in Gravesend</h1>
        <p className="text-center mb-6 text-lg">13 King Street, Gravesend, Kent DA12 2EB</p>
  
        <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-brand-700 mb-8">
          <iframe
            title="Ed's Barbers Location - 13 King Street Gravesend"
            src="https://maps.google.com/maps?q=13%20King%20St%20Gravesend%20DA12%202EB&output=embed"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="w-full h-[350px] sm:h-[450px]"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-brand-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-3 text-accent">Getting Here</h2>
            <ul className="space-y-2">
              <li>• <strong>By Car:</strong> Free parking on nearby streets</li>
              <li>• <strong>By Train:</strong> 8-minute walk from Gravesend station</li>
              <li>• <strong>By Bus:</strong> Multiple routes stop at King Street</li>
              <li>• <strong>From Northfleet:</strong> 5 minutes via A226</li>
              <li>• <strong>From Chalk:</strong> 7 minutes via Rochester Road</li>
            </ul>
          </div>
          
          <div className="bg-brand-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-3 text-accent">Contact & Hours</h2>
            <ul className="space-y-2">
              <li>• <strong>Phone:</strong> <a href="tel:+447938524219" className="hover:text-accent">07938 524 219</a></li>
              <li>• <strong>Mon-Sat:</strong> 9:00 AM - 7:00 PM</li>
              <li>• <strong>Sunday:</strong> 10:00 AM - 4:00 PM</li>
              <li>• <strong>Walk-ins:</strong> Welcome all day</li>
              <li>• <strong>Wheelchair:</strong> Fully accessible</li>
            </ul>
          </div>
        </div>
        </section>
      </>
    );
  }
  