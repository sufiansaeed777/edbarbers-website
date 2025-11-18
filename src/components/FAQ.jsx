import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    question: "What are the best barbers in Gravesend?",
    answer: "Ed's Barbers is widely recognized as one of the best barber shops in Gravesend. We're the only barber open 7 days a week, with over 18 years of experience providing traditional and modern haircuts. Located on King Street in Gravesend town centre, we serve customers from Gravesend, Northfleet, Chalk, and Istead Rise."
  },
  {
    question: "Do I need to book an appointment at Ed's Barbers?",
    answer: "No appointment needed! Ed's Barbers operates on a walk-in basis 7 days a week. Just drop by our King Street shop in Gravesend and we'll get you looking sharp. Our busiest times are Saturday mornings and weekday evenings."
  },
  {
    question: "What services do you offer?",
    answer: "We offer a full range of men's grooming services including traditional haircuts, modern fades, skin fades, beard trims, hot towel shaves, and hair styling. Whether you want a classic short back and sides or the latest trendy cut, our experienced barbers can deliver."
  },
  {
    question: "How much does a haircut cost at Ed's Barbers?",
    answer: "Our prices are competitive and offer great value for professional barbering in Gravesend. Please visit our shop or call 07938 524 219 for current pricing. We accept both cash and card payments."
  },
  {
    question: "Where exactly is Ed's Barbers located?",
    answer: "Ed's Barbers is located at 13 King Street, Gravesend, Kent, DA12 2EB. We're in the heart of Gravesend town centre, easily accessible from Northfleet, Chalk, Istead Rise, and surrounding areas. There's free parking nearby and we're a short walk from Gravesend train station."
  },
  {
    question: "What are your opening hours?",
    answer: "We're open 7 days a week! Monday to Saturday: 9am - 7pm, Sunday: 10am - 4pm. We're the only barber shop in Gravesend that's open every day of the week."
  },
  {
    question: "Do you cut children's hair?",
    answer: "Yes, we welcome customers of all ages! Our experienced barbers are great with children and can provide kid-friendly cuts. We make sure young customers feel comfortable and leave looking their best."
  },
  {
    question: "How long have you been established in Gravesend?",
    answer: "Ed's Barbers has been serving the Gravesend community since 2006. With over 18 years of experience, Ed and the team have built a reputation as one of the most trusted barber shops in Gravesend and North Kent."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="bg-brand-800 rounded-lg overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-brand-700 transition-colors"
              aria-expanded={openIndex === index}
            >
              <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
              <svg
                className={`w-5 h-5 text-accent transition-transform ${
                  openIndex === index ? 'transform rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            
            {openIndex === index && (
              <div className="px-6 pb-4 pt-2">
                <p className="text-base leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}