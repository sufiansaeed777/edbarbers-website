import { FaStar } from 'react-icons/fa';

export default function GoogleReviews() {
  const reviews = [
    {
      author: "Tom Ellen",
      rating: 5,
      date: "Google Review",
      text: "I have been using Ed's for some time now. All the staff are friendly, competent, skilled and helpful. Never been disappointed with the service Ed and his team provide. I would very highly recommend this Barber shop."
    },
    {
      author: "Billy Cheung", 
      rating: 5,
      date: "Google Review",
      text: "I've been here twice. Very bright and patient barbers. Will definitely come again!"
    },
    {
      author: "Drué de Lobel",
      rating: 5,
      date: "Google Review",
      text: "Always a nice clean cut, friendly staff"
    },
    {
      author: "Customer Review",
      rating: 5,
      date: "Google Review", 
      text: "Best haircut I've had in years, Ed's a really nice fella, definitely coming back and recommending 👍"
    },
    {
      author: "Local Customer",
      rating: 5,
      date: "Google Review",
      text: "Good service, good team, did a nice job cutting my hair and trimming my beard and fair price, definitely recommend this barbers"
    },
    {
      author: "Regular Customer",
      rating: 5,
      date: "Google Review",
      text: "Always get a great hair cut here. Been to others in Gravesend and Eds always comes out the best"
    }
  ];

  return (
    <section className="bg-brand-800 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Customer Reviews</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <FaStar key={i} />)}
            </div>
            <span className="text-lg font-semibold">4.7</span>
            <span className="text-gray-400">(198 reviews)</span>
          </div>
          <p className="text-sm text-gray-300">Ed's Barbers • 13 King Street, Gravesend</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-brand-700 rounded-lg p-6">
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

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <a 
            href="https://www.google.com/search?q=eds+barbers+gravesend+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View All Google Reviews
          </a>
          <a 
            href="https://www.fresha.com/lvp/eds-barbers-king-street-ov003P"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Book on Fresha
          </a>
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-400">
            Walk-ins always welcome • Open 7 days a week • Call{" "}
            <a href="tel:+447938524219" className="text-accent hover:underline">
              07938 524 219
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}