import React from 'react';
import ModernNavbar from './ModernNavbar';
import Footer from './Footer';
import { motion } from 'framer-motion';
import { StarIcon, QuoteIcon, MapPinIcon } from 'lucide-react';
const TestimonialsPage = () => {
  const testimonials = [{
    name: 'Sarah Jenkins',
    location: 'Tampa, FL',
    rating: 5,
    text: "I was skeptical at first about 'cash buyers', but Marine Buys Houses was completely professional. They explained everything clearly, didn't pressure me, and closed exactly when they said they would. Highly recommend!",
    tag: 'Inherited Home'
  }, {
    name: 'Michael Rodriguez',
    location: 'Orlando, FL',
    rating: 5,
    text: 'After my divorce, I needed to sell the house quickly to move on. They gave me a fair offer and handled all the paperwork. It was such a relief to have this done in just 10 days.',
    tag: 'Divorce'
  }, {
    name: 'Robert & Linda Chen',
    location: 'St. Petersburg, FL',
    rating: 5,
    text: "We were tired of being landlords to a property that needed too many repairs. They bought it as-is, with the tenants still in place. Easiest real estate transaction we've ever done.",
    tag: 'Landlord'
  }, {
    name: 'James Wilson',
    location: 'Clearwater, FL',
    rating: 5,
    text: 'As a fellow veteran, I appreciated the straight talk and integrity. No hidden fees, no last-minute changes. Just an honest deal done right.',
    tag: 'Veteran'
  }, {
    name: 'Patricia Moore',
    location: 'Brandon, FL',
    rating: 5,
    text: "I was facing foreclosure and didn't know what to do. They helped me understand my options and bought the house before the bank could take it. They literally saved my credit.",
    tag: 'Foreclosure'
  }, {
    name: 'David Thompson',
    location: 'Sarasota, FL',
    rating: 4,
    text: 'The process was very smooth. The offer was a bit lower than market value, but considering I paid no commissions and made no repairs, it was definitely worth it for the convenience.',
    tag: 'Relocation'
  }];
  return <div className="min-h-screen bg-gray-50">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#0a192f] text-white text-center px-4">
        <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.6
      }} className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6 space-x-1">
            {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} className="w-8 h-8 text-[#ffc107] fill-current" />)}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Real Stories from Real Sellers
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We've helped hundreds of homeowners in Florida sell their homes
            fast. Here's what they have to say about their experience.
          </p>
        </motion.div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.1,
          duration: 0.5
        }} whileHover={{
          y: -5
        }} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 relative">
              <QuoteIcon className="absolute top-6 right-6 w-10 h-10 text-gray-100 fill-current" />

              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => <StarIcon key={i} className="w-4 h-4 text-[#ffc107] fill-current" />)}
              </div>

              <p className="text-gray-600 mb-6 italic relative z-10">
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-100 pt-4 flex justify-between items-end">
                <div>
                  <p className="font-bold text-[#0a192f]">{testimonial.name}</p>
                  <div className="flex items-center text-gray-400 text-sm mt-1">
                    <MapPinIcon className="w-3 h-3 mr-1" />
                    {testimonial.location}
                  </div>
                </div>
                <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {testimonial.tag}
                </span>
              </div>
            </motion.div>)}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center bg-[#ffc107]/10 rounded-3xl p-12 border border-[#ffc107]/20">
          <h2 className="text-3xl font-bold text-[#0a192f] mb-4">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Join the hundreds of happy homeowners who sold their house the easy
            way. No repairs, no fees, just cash in your pocket.
          </p>
          <button className="bg-[#0a192f] hover:bg-[#152747] text-white text-lg font-bold px-10 py-4 rounded-md transition transform hover:scale-105 shadow-lg">
            Get Your Free Cash Offer
          </button>
        </div>
      </section>

      <Footer />
    </div>;
};
export default TestimonialsPage;