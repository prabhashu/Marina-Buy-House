import React from 'react';
import { ShieldCheckIcon, AwardIcon } from 'lucide-react';
const AboutHero = () => {
  return <section className="relative bg-[#0a192f] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
      backgroundImage: 'radial-gradient(#ffc107 1px, transparent 1px)',
      backgroundSize: '30px 30px'
    }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="bg-[#0a192f]/80 p-6 md:p-10 rounded-2xl backdrop-blur-md border border-white/10 shadow-2xl">
              <div className="inline-flex items-center space-x-2 bg-[#ffc107]/10 text-[#ffc107] px-3 py-1 rounded-full text-sm font-bold mb-6 border border-[#ffc107]/20">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>HONOR • COURAGE • COMMITMENT</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                About{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc107] to-[#ffdb58]">
                  Marine Buys Houses
                </span>
              </h1>

              <p className="text-xl md:text-2xl font-medium mb-8 text-gray-200 leading-relaxed">
                Your Trusted Local Cash Home Buyer, Owned and Operated by a U.S.
                Marine
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-gradient-to-r from-[#ffc107] to-[#e0aa00] px-5 py-3 rounded-lg shadow-lg shadow-[#ffc107]/20 transform hover:scale-105 transition-transform">
                  <AwardIcon className="h-6 w-6 text-[#0a192f] mr-2" />
                  <span className="font-bold text-[#0a192f] uppercase tracking-wide">
                    VETERAN-OWNED
                  </span>
                </div>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed">
                With over a decade of experience helping Florida homeowners, we
                bring military precision and integrity to every home purchase.
                When you need to sell fast, you deserve a buyer who stands by
                their word.
              </p>

              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-lg font-bold px-8 py-4 rounded-lg transition-all hover:shadow-lg backdrop-blur-sm">
                Get Your Free Cash Offer
              </button>
            </div>
          </div>

          <div className="order-1 md:order-2 relative group">
            <div className="relative h-[400px] md:h-[600px] overflow-hidden rounded-2xl shadow-2xl border-4 border-white/10">
              <img src="https://images.unsplash.com/photo-1595561579181-263fe6175b73?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" alt="Marine in uniform" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] via-transparent to-transparent opacity-80"></div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 bg-white p-6 rounded-xl shadow-2xl border-l-4 border-[#ffc107] max-w-xs">
              <div className="flex items-center mb-2">
                <div className="bg-[#0a192f] p-2 rounded-full mr-3">
                  <ShieldCheckIcon className="h-6 w-6 text-[#ffc107]" />
                </div>
                <div>
                  <p className="text-[#0a192f] font-bold text-2xl leading-none">
                    10+ Years
                  </p>
                  <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">
                    Serving Florida
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm mt-2">
                Dedicated to serving homeowners with the same loyalty we served
                our country.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutHero;