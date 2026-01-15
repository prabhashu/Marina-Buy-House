import React from 'react';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
const Testimonials = () => {
  const testimonials = [{
    text: "I inherited a home I couldn't keep up with. Marine Buys Houses gave me a great offer, handled everything, and I closed on the house in a week. Super respectful and professional!",
    name: 'Lisa G.',
    location: 'Tampa FL'
  }, {
    text: 'As a tired landlord, I was ready to walk away. These guys made it quick and painless. No repairs, just cash.',
    name: 'Robert T.',
    location: 'St. Petersburg, FL'
  }, {
    text: 'After my divorce, I needed to move on fast. Marine Buys Houses treated me with dignity and completed the process quickly. Highly recommended.',
    name: 'Maria J.',
    location: 'Clearwater FL'
  }];
  return <section id="testimonials" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
            Real Stories from Sellers Like You
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => <StarIcon key={i} className="h-5 w-5 text-[#ffc107] fill-current" />)}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-[#0a192f]">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.location}</p>
              </div>
            </div>)}
        </div>
        <div className="flex justify-center mt-10">
          <button className="bg-gray-200 hover:bg-gray-300 rounded-full p-2 mr-2">
            <ChevronLeftIcon className="h-5 w-5 text-[#0a192f]" />
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 rounded-full p-2">
            <ChevronRightIcon className="h-5 w-5 text-[#0a192f]" />
          </button>
        </div>
      </div>
    </section>;
};
export default Testimonials;