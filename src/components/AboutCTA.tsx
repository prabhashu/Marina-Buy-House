import React from 'react';
import { PhoneIcon } from 'lucide-react';
const AboutCTA = () => {
  return <section className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gray-50 rounded-xl p-8 md:p-12 shadow-lg border border-gray-200">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-6">
            Ready to Work with a Veteran Home Buyer You Can Trust?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact us today to get your no-obligation cash offer from a veteran
            home buyer you can count on. We're ready to serve you — with honor,
            speed, and transparency.
          </p>
          <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] text-lg font-bold px-8 py-4 rounded-md transition transform hover:scale-105 flex items-center mx-auto">
            <PhoneIcon className="h-5 w-5 mr-2" />
            Get Your Free Cash Offer
          </button>
          <div className="mt-10">
            <h3 className="text-2xl font-bold text-[#0a192f] mb-2">
              Marine Buys Houses
            </h3>
            <p className="text-lg font-semibold text-gray-600">
              Fast. Fair. Faithful to Our Word.
            </p>
            <div className="flex items-center justify-center mt-4">
              <div className="bg-[#0a192f] px-4 py-2 rounded-md flex items-center">
                <img src="https://images.unsplash.com/photo-1596452932476-7b5ca3da46f7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80" alt="U.S. flag" className="h-6 w-6 object-contain mr-2" />
                <span className="text-white font-medium">
                  Veteran-Owned | Local | Trusted
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutCTA;