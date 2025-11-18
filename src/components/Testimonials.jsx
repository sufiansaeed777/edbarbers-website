
const reviews = [
  {
    author: "James Thompson",
    rating: 5,
    date: "2024-11-15",
    text: "Best barber in Gravesend! Ed's been cutting my hair for years. Always consistent, professional, and knows exactly what I want. The only place I trust with my hair.",
    location: "Gravesend"
  },
  {
    author: "Michael Davies",
    rating: 5,
    date: "2024-11-20",
    text: "Travelled from Northfleet and it was worth it. Great atmosphere, skilled barbers, and open on Sundays which is perfect for my schedule. My go-to barber shop now.",
    location: "Northfleet"
  },
  {
    author: "Daniel Wilson",
    rating: 5,
    date: "2024-11-25",
    text: "Outstanding service! Got a skin fade and beard trim - absolutely perfect. The attention to detail is what sets Ed's apart from other barbers in Gravesend.",
    location: "Chalk"
  },
  {
    author: "Ryan Cooper",
    rating: 5,
    date: "2024-12-01",
    text: "Been to many barbers in Kent, but Ed's is by far the best. Traditional hot towel shave was incredible. Can see why they've been around for 18+ years.",
    location: "Istead Rise"
  },
  {
    author: "Oliver Brown",
    rating: 5,
    date: "2024-12-05",
    text: "Walk-in service is so convenient. Never have to wait long and the quality is always top-notch. Highly recommend to anyone looking for a barber in Gravesend.",
    location: "Gravesend"
  },
  {
    author: "Alex Johnson",
    rating: 5,
    date: "2024-12-10",
    text: "My son and I both get our hair cut here. Great with kids and adults alike. Fair prices for the quality you get. The best barber shop in town!",
    location: "Riverview Park"
  }
];

export default function Testimonials() {
  return (
    <section className="py-12 bg-brand-900">

      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
          What Our Customers Say
        </h2>
        <p className="text-center text-lg mb-8">
          Rated 4.8/5 from over 127 reviews
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-brand-800 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-3">
                <div className="flex text-accent">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-2 text-sm opacity-70">{review.location}</span>
              </div>
              
              <p className="mb-4 text-base leading-relaxed">{review.text}</p>
              
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold">{review.author}</span>
                <span className="opacity-70">
                  {new Date(review.date).toLocaleDateString('en-GB', { 
                    month: 'short', 
                    year: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-lg mb-4">
            Join hundreds of satisfied customers who trust Ed's Barbers
          </p>
          <a 
            href="tel:+447938524219" 
            className="inline-block bg-accent text-brand-900 px-6 py-3 rounded-lg font-semibold hover:bg-accent-dark transition-colors"
          >
            Call Now: 07938 524 219
          </a>
        </div>
      </div>
    </section>
  );
}