import React from 'react';
const HowItWorksHero = () => {
  return <section className="relative bg-[#0a192f] text-white">
      <div className="absolute inset-0 z-0 opacity-20" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
        <div className="md:max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            How It <span className="text-[#ffc107]">Works</span>
          </h1>
          <div className="w-24 h-1 bg-[#ffc107] mb-8"></div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            No Repairs. No Fees. No Headaches.
            <br />
            <span className="text-[#ffc107]">
              Just a Simple, Fast Cash Sale.
            </span>
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            At Marine Buys Houses, we understand that life can throw curveballs.
            Whether you're dealing with foreclosure, an inherited property,
            divorce, relocation, or a home that's seen better days — we're here
            to help you move forward, fast.
          </p>
          <p className="text-xl mb-8 text-gray-200">
            If you've been wondering how to sell your house fast without the
            stress of agents, showings, or repairs — you're in the right place.
          </p>
          <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] text-lg font-bold px-8 py-4 rounded-md transition transform hover:scale-105">
            Get Your Free Cash Offer Now
          </button>
        </div>
      </div>
    </section>;
};
export default HowItWorksHero;