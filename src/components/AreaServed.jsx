import { Link } from 'react-router-dom';

export default function AreaServed() {
  const areas = [
    { name: "Gravesend Town Centre", distance: "0 mins", description: "Located on King Street", link: "/location" },
    { name: "Northfleet", distance: "5 mins", description: "Quick drive via A226", link: "/locations/northfleet" },
    { name: "Chalk", distance: "7 mins", description: "Easy access from Chalk Road", link: "/locations/chalk" },
    { name: "Istead Rise", distance: "10 mins", description: "Short journey via A227" },
    { name: "Riverview Park", distance: "8 mins", description: "Convenient town centre location" },
    { name: "Shorne", distance: "12 mins", description: "Accessible via A226" },
    { name: "Cobham", distance: "15 mins", description: "Worth the trip for quality cuts" },
    { name: "Higham", distance: "10 mins", description: "Easy parking nearby" }
  ];

  return (
    <section className="bg-brand-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
          Serving Gravesend & Surrounding Areas
        </h2>
        <p className="text-center text-lg mb-8 max-w-3xl mx-auto">
          Ed's Barbers is conveniently located in Gravesend town centre, making us 
          easily accessible from all surrounding neighborhoods. We're proud to serve 
          customers from across North Kent.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area, index) => (
            area.link ? (
              <Link
                key={index}
                to={area.link}
                className="bg-brand-800 rounded-lg p-4 hover:bg-brand-700 transition-colors block"
              >
                <h3 className="font-semibold text-lg text-accent">{area.name}</h3>
                <p className="text-sm mt-1">{area.distance} away</p>
                <p className="text-xs mt-2 opacity-80">{area.description}</p>
              </Link>
            ) : (
              <div key={index} className="bg-brand-800 rounded-lg p-4 hover:bg-brand-700 transition-colors">
                <h3 className="font-semibold text-lg text-accent">{area.name}</h3>
                <p className="text-sm mt-1">{area.distance} away</p>
                <p className="text-xs mt-2 opacity-80">{area.description}</p>
              </div>
            )
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-base mb-4">
            <strong>Why customers travel to Ed's Barbers:</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-accent text-brand-900 px-3 py-1 rounded-full">✓ Open 7 days</span>
            <span className="bg-accent text-brand-900 px-3 py-1 rounded-full">✓ No appointment needed</span>
            <span className="bg-accent text-brand-900 px-3 py-1 rounded-full">✓ 18+ years experience</span>
            <span className="bg-accent text-brand-900 px-3 py-1 rounded-full">✓ Expert fades & traditional cuts</span>
          </div>
        </div>
      </div>
    </section>
  );
}