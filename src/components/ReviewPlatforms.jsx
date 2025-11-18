export default function ReviewPlatforms() {
  const platforms = [
    {
      name: "Google",
      rating: "4.7",
      reviews: "198",
      url: "https://www.google.com/search?q=eds+barbers+gravesend+reviews"
    },
    {
      name: "Fresha",
      rating: "5.0",
      reviews: "89",
      url: "https://www.fresha.com/lvp/eds-barbers-king-street-ov003P"
    },
    {
      name: "Birdeye",
      rating: "4.7",
      reviews: "194",
      url: "https://reviews.birdeye.com/eds-barbers-171138012607640"
    },
    {
      name: "Yell",
      rating: "4.5",
      reviews: "42",
      url: "https://www.yell.com/biz/e-d-s-barber-shop-gravesend-9673956/"
    }
  ];

  return (
    <section className="bg-brand-900 py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-xl font-bold text-center mb-6">Find Us On</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {platforms.map((platform, idx) => (
            <a
              key={idx}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-800 hover:bg-brand-700 rounded-lg p-4 text-center transition-colors"
            >
              <div className="font-semibold text-lg">{platform.name}</div>
              <div className="text-yellow-400 text-2xl font-bold">{platform.rating}★</div>
              <div className="text-sm text-gray-400">{platform.reviews} reviews</div>
            </a>
          ))}
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-400 mb-4">
            Trusted by hundreds of customers across Gravesend, Northfleet, and Chalk
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
            <span>Verified on: Google Business Profile</span>
            <span>•</span>
            <span>Bookable on: Fresha</span>
            <span>•</span>
            <span>Listed on: Yell.com</span>
          </div>
        </div>
      </div>
    </section>
  );
}