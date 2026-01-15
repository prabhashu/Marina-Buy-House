import React from 'react';
import { QuoteIcon, ShieldCheckIcon } from 'lucide-react';
const AboutFounder = () => {
  return <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:space-x-16">
          <div className="md:w-1/2 mb-12 md:mb-0 relative">
            <div className="relative z-10">
              <div className="absolute inset-0 bg-[#ffc107] rounded-2xl transform rotate-3 translate-x-2 translate-y-2 z-0"></div>
              <img src="https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1171&q=80" alt="Founder of Marine Buys Houses" className="relative rounded-2xl shadow-xl w-full object-cover h-[500px] z-10 border-4 border-white" />

              <div className="absolute -bottom-6 -right-6 bg-[#0a192f] p-6 rounded-xl shadow-2xl z-20 border border-white/10">
                <div className="flex items-center space-x-3">
                  <ShieldCheckIcon className="h-8 w-8 text-[#ffc107]" />
                  <div>
                    <p className="text-white font-bold text-xl">USMC</p>
                    <p className="text-[#ffc107] text-xs uppercase tracking-wider">
                      Veteran Owned
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative dots */}
            <div className="absolute -top-10 -left-10 w-32 h-32 opacity-20" style={{
            backgroundImage: 'radial-gradient(#0a192f 2px, transparent 2px)',
            backgroundSize: '12px 12px'
          }}></div>
          </div>

          <div className="md:w-1/2">
            <div className="inline-block bg-[#ffc107]/10 text-[#0a192f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              MEET THE TEAM
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-6">
              From the Frontlines to <br />
              <span className="text-[#ffc107]">Florida Real Estate</span>
            </h2>

            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              After proudly serving in the United States Marine Corps, our
              founder returned home with a new mission: helping people through
              real estate.
            </p>

            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Marine Buys Houses was born from the desire to continue serving —
              this time by offering a simple, honest way to sell a home without
              the usual stress, fees, or uncertainty of the traditional market.
            </p>

            <div className="bg-gray-50 p-8 rounded-2xl border-l-4 border-[#ffc107] relative">
              <QuoteIcon className="absolute top-4 right-4 h-8 w-8 text-gray-200" />
              <p className="text-gray-700 italic text-lg font-medium relative z-10">
                "The values I learned in the Marines — honor, courage, and
                commitment — are the same values I bring to every home purchase.
                When I give my word, you can count on it."
              </p>
              <div className="mt-6 flex items-center">
                <div className="w-10 h-10 bg-[#0a192f] rounded-full flex items-center justify-center text-[#ffc107] font-bold mr-3">
                  MB
                </div>
                <div>
                  <p className="font-bold text-[#0a192f]">Founder Name</p>
                  <p className="text-sm text-gray-500">
                    Founder, Marine Buys Houses
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutFounder;