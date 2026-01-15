import React from 'react';
import { CheckIcon } from 'lucide-react';
const WhyChooseUs = () => {
  const benefits = ['Trusted, Local, Veteran-Owned', 'Fast & Fair Cash Offers', 'No Commissions or Hidden Fees', 'No Repairs Needed', 'Sell Without a Realtor'];
  return <section id="why-choose-us" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:space-x-12">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Marine veteran in front of house" className="rounded-lg shadow-xl w-full" />
              <div className="absolute -bottom-6 -right-6 bg-[#ffc107] p-6 rounded-lg shadow-lg hidden md:block">
                <p className="text-[#0a192f] font-bold text-xl">7 Days</p>
                <p className="text-[#0a192f] text-sm">Average Closing Time</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
              Why Choose Marine Buys Houses
            </h2>
            <div className="w-20 h-1 bg-[#ffc107] mb-6"></div>
            <h3 className="text-xl font-semibold mb-6">
              Honor. Integrity. Fast Cash.
            </h3>
            <p className="text-gray-600 mb-8">
              As a U.S. Marine veteran-owned company, we bring military values
              to real estate—trust, discipline, and follow-through. When you're
              in a tough spot, you deserve a buyer you can count on.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 bg-[#0a192f] rounded-full p-1">
                    <CheckIcon className="h-5 w-5 text-[#ffc107]" />
                  </div>
                  <p className="ml-3 text-gray-700 font-medium">{benefit}</p>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default WhyChooseUs;