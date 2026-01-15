import React from 'react';
import { ShieldCheckIcon } from 'lucide-react';
const CTASection = () => {
  return <section className="py-16 md:py-24 bg-[#0a192f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="md:w-2/3 mb-10 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Sell Your House Fast for Cash?
            </h2>
            <p className="text-xl mb-6 text-gray-300">
              You've served your time dealing with stress. Let us serve you
              now—with a fast, fair, and respectful home sale experience.
              Whether you're facing foreclosure, inherited a house, or want out,
              we're here to help.
            </p>
            <p className="text-xl font-bold mb-8">
              Call Now or Fill Out the Form to Get Your Free Cash Offer Today.
            </p>
            <div className="flex items-center text-sm text-gray-300">
              <ShieldCheckIcon className="h-5 w-5 text-[#ffc107] mr-2" />
              <span>
                No obligation. No pressure. It's just a Marine-level commitment
                to getting it done right.
              </span>
            </div>
          </div>
          <div className="md:w-1/3 bg-white p-8 rounded-lg shadow-xl">
            <h3 className="text-xl font-bold text-[#0a192f] mb-4">
              Get Your Free Cash Offer
            </h3>
            <form>
              <div className="mb-4">
                <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ffc107]" />
              </div>
              <div className="mb-4">
                <input type="email" placeholder="Email Address" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ffc107]" />
              </div>
              <div className="mb-4">
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ffc107]" />
              </div>
              <div className="mb-6">
                <input type="text" placeholder="Property Address" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ffc107]" />
              </div>
              <button type="submit" className="w-full bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] font-bold py-3 px-4 rounded-md transition">
                Get My Cash Offer
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>;
};
export default CTASection;