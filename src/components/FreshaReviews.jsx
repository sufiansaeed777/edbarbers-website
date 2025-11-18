import { FaStar } from 'react-icons/fa';

export default function FreshaReviews() {
  const reviews = [
    {
      author: "Paul M.",
      rating: 5,
      date: "Fresha Review",
      text: "Excellent service every time. Ed is very skilled and professional. The shop is always clean and welcoming."
    },
    {
      author: "Steve R.", 
      rating: 5,
      date: "Fresha Review",
      text: "Best barbers in Gravesend by far. Great attention to detail and always leave looking sharp."
    },
    {
      author: "Mark T.",
      rating: 5,
      date: "Fresha Review",
      text: "Been going to Ed's for years. Consistent quality cuts and friendly service. Highly recommend!"
    },
    {
      author: "James L.",
      rating: 5,
      date: "Fresha Review", 
      text: "Open on Sundays which is perfect for my schedule. Professional service and fair prices."
    }
  ];

  return (
    <section className="bg-brand-700 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Fresha Reviews</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <FaStar key={i} />)}
            </div>
            <span className="text-lg font-semibold">5.0</span>
            <span className="text-gray-400">(89 reviews)</span>
          </div>
          <p className="text-sm text-gray-300">Book Online at Ed's Barbers</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-brand-800 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex text-yellow-400 text-sm">
                  {[...Array(review.rating)].map((_, i) => <FaStar key={i} />)}
                </div>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>
              <p className="text-sm mb-3 min-h-[60px]">{review.text}</p>
              <p className="text-sm font-semibold text-gray-300">— {review.author}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a 
            href="https://www.fresha.com/lvp/eds-barbers-king-street-ov003P"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Book Appointment on Fresha
          </a>
        </div>
      </div>
    </section>
  );
}