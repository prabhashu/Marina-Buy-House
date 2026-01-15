import React from 'react';
import { ClipboardListIcon, DollarSignIcon, CalendarIcon } from 'lucide-react';
const HowItWorks = () => {
  return <section id="how-it-works" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
            Selling Your House is Easy as 1-2-3
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition">
            <div className="bg-[#0a192f] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <ClipboardListIcon className="h-8 w-8 text-[#ffc107]" />
            </div>
            <h3 className="text-xl font-bold text-[#0a192f] mb-4">
              Step 1: Request Your Offer
            </h3>
            <p className="text-gray-600">
              Please fill out our quick form or contact us by phone. We'll
              schedule a time to learn more about your property—no pressure, no
              obligation.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition">
            <div className="bg-[#0a192f] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <DollarSignIcon className="h-8 w-8 text-[#ffc107]" />
            </div>
            <h3 className="text-xl font-bold text-[#0a192f] mb-4">
              Step 2: Get a Fair Cash Offer
            </h3>
            <p className="text-gray-600">
              We evaluate your home and send you a competitive, no-hassle offer:
              no waiting, no showings, and no costly repairs required.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition">
            <div className="bg-[#0a192f] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <CalendarIcon className="h-8 w-8 text-[#ffc107]" />
            </div>
            <h3 className="text-xl font-bold text-[#0a192f] mb-4">
              Step 3: Close On Your Terms
            </h3>
            <p className="text-gray-600">
              Choose your closing date—we handle all the paperwork and cover the
              costs. Walk away with cash in hand in as little as 7 days.
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default HowItWorks;